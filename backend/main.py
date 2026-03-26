import os
import json
import asyncio
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException, Depends, status, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, ForeignKey, Text, and_
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session, relationship
from pydantic import BaseModel
from jose import JWTError, jwt
# import bcrypt directly instead of passlib to fix ValueError on Python 3.13
import bcrypt
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import random
import io

# --- Configuration ---
SECRET_KEY = os.getenv("SECRET_KEY", "super-secret-business-key")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 600

# --- Database Setup ---
SQLALCHEMY_DATABASE_URL = "sqlite:///./business_hub.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# --- Security (Using direct bcrypt) ---
def verify_password(plain_password: str, hashed_password: str):
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))

def get_password_hash(password: str):
    # Truncate to 72 bytes just to be safe (bcrypt limit)
    pwd_bytes = password.encode('utf-8')[:72]
    return bcrypt.hashpw(pwd_bytes, bcrypt.gensalt()).decode('utf-8')

# --- Database Models ---
class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password_hash = Column(String)
    role = Column(String)  # admin, sales, warehouse

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    sku = Column(String, unique=True)
    category = Column(String)
    stock = Column(Integer)
    threshold = Column(Integer)
    price = Column(Float)

class Sale(Base):
    __tablename__ = "sales"
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    rep_id = Column(Integer, ForeignKey("users.id"))
    quantity = Column(Integer)
    amount = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    product = relationship("Product")
    rep = relationship("User")

class Invoice(Base):
    __tablename__ = "invoices"
    id = Column(String, primary_key=True)
    customer = Column(String)
    rep_id = Column(Integer, ForeignKey("users.id"))
    amount = Column(Float)
    tax = Column(Float)
    total = Column(Float)
    status = Column(String)  # paid, pending, overdue, draft
    created_at = Column(DateTime, default=datetime.utcnow)
    due_date = Column(DateTime)
    
    rep = relationship("User")

# Create tables
Base.metadata.create_all(bind=engine)

# --- Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str

class UserLogin(BaseModel):
    username: str
    password: str

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    sku: Optional[str] = None
    category: Optional[str] = None
    stock: Optional[int] = None
    threshold: Optional[int] = None
    price: Optional[float] = None

class ProductCreate(BaseModel):
    name: str
    sku: str
    category: str
    stock: int
    threshold: int
    price: float

class InvoiceCreate(BaseModel):
    customer: str
    amount: float
    status: str = "pending"
    due_date: Optional[datetime] = None
    rep_username: Optional[str] = None

class UserCreate(BaseModel):
    username: str
    password: str
    role: str = "sales"

# --- FastAPI App ---
app = FastAPI(title="Business Hub API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Dependency ---
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Auth Helpers ---
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# --- Seed Data ---
def seed_db():
    db = SessionLocal()
    if db.query(User).count() == 0:
        # Create default users
        admin = User(username="admin", password_hash=get_password_hash("admin123"), role="admin")
        sales = User(username="sales_rep", password_hash=get_password_hash("rep123"), role="sales")
        warehouse = User(username="warehouse_user", password_hash=get_password_hash("warehouse123"), role="warehouse")
        db.add_all([admin, sales, warehouse])
        
        # Create dummy inventory
        p1 = Product(name="Widget Pro X1", sku="WPX-001", category="Widgets", stock=5, threshold=20, price=29.99)
        p2 = Product(name="Connector Cable 2m", sku="CC2-014", category="Cables", stock=12, threshold=50, price=8.50)
        p3 = Product(name="Sensor Module V3", sku="SM3-008", category="Electronics", stock=3, threshold=15, price=74.0)
        db.add_all([p1, p2, p3])
        
        # Invoices
        inv1 = Invoice(id="INV-2026-001", customer="Acme Corp", amount=24500, tax=4410, total=28910, status="paid", due_date=datetime.now())
        db.add(inv1)
        
        db.commit()
    db.close()

seed_db()

# --- Real-Time Manager ---
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: Dict[str, Any]):
        for connection in self.active_connections:
            try:
                await connection.send_text(json.dumps(message))
            except:
                pass

manager = ConnectionManager()

# --- Endpoints ---

@app.post("/api/auth/login", response_model=Token)
async def login(user_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == user_data.username).first()
    if not user or not verify_password(user_data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    
    access_token = create_access_token(data={"sub": user.username, "role": user.role})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/api/auth/register")
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.username == user_data.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    
    new_user = User(
        username=user_data.username, 
        password_hash=get_password_hash(user_data.password), 
        role=user_data.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"status": "success", "username": new_user.username}

@app.get("/api/dashboard")
async def get_dashboard(db: Session = Depends(get_db)):
    # Calculating live metrics
    metrics = [
        {"label": "Revenue MTD", "value": "$58,240", "change": "+12.5%", "up": True, "icon": "DollarSign"},
        {"label": "Active Deals", "value": "108", "change": "+8", "up": True, "icon": "TrendingUp"},
        {"label": "Stock Items", "value": f"{db.query(Product).count()}", "change": "Live", "up": True, "icon": "Package"} ,
        {"label": "Open Invoices", "value": f"{db.query(Invoice).filter(Invoice.status != 'paid').count()}", "change": "$42.5K", "up": True, "icon": "FileText"},
    ]
    
    # Static data for chart demonstration
    revenueData = [
        {"month": "Jan", "revenue": 42000, "target": 40000},
        {"month": "Feb", "revenue": 38000, "target": 42000},
        {"month": "Mar", "revenue": 55000, "target": 45000},
        {"month": "Apr", "revenue": 49000, "target": 48000},
        {"month": "May", "revenue": 62000, "target": 50000},
        {"month": "Jun", "revenue": 58000, "target": 55000},
    ]
    
    pipelineData = [
        {"stage": "Lead", "count": 45, "value": 180000},
        {"stage": "Qualified", "count": 28, "value": 224000},
        {"stage": "Proposal", "count": 15, "value": 195000},
        {"stage": "Negotiation", "count": 8, "value": 160000},
        {"stage": "Closed", "count": 12, "value": 312000},
    ]
    
    recent_deals = [
        {"name": "Acme Corp", "rep": "Sarah K.", "value": "$24,500", "stage": "Proposal", "probability": "75%"},
        {"name": "TechVentures", "rep": "James L.", "value": "$18,200", "stage": "Negotiation", "probability": "85%"},
    ]
    
    low_stock = []
    for p in db.query(Product).filter(Product.stock <= Product.threshold).all():
        low_stock.append({"name": p.name, "sku": p.sku, "stock": p.stock, "threshold": p.threshold})

    return {
        "metrics": metrics,
        "revenueData": revenueData,
        "pipelineData": pipelineData,
        "recentDeals": recent_deals,
        "lowStockItems": low_stock
    }

@app.get("/api/inventory")
async def get_inventory(db: Session = Depends(get_db)):
    items = db.query(Product).all()
    res = []
    for i in items:
        status = "ok"
        if i.stock <= i.threshold:
            status = "low"
        if i.stock <= (i.threshold / 2):
            status = "critical"
        res.append({
            "id": i.id,
            "name": i.name,
            "sku": i.sku,
            "category": i.category,
            "stock": i.stock,
            "threshold": i.threshold,
            "price": i.price,
            "status": status
        })
    return res

@app.post("/api/inventory")
async def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    if db.query(Product).filter(Product.sku == product.sku).first():
        raise HTTPException(status_code=400, detail="SKU already exists")
    new_product = Product(**product.dict())
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product

@app.put("/api/inventory/{sku}")
async def update_stock(sku: str, update: ProductUpdate, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.sku == sku).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    for key, value in update.dict(exclude_unset=True).items():
        setattr(product, key, value)
    
    db.commit()
    # Broadcast update
    dash_data = await get_dashboard(db)
    await manager.broadcast({"type": "UPDATE_DASHBOARD", "data": dash_data})
    return {"status": "success", "stock": product.stock}

@app.get("/api/invoices")
async def get_invoices(username: Optional[str] = None, role: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(Invoice)
    if role == "sales" and username:
        user = db.query(User).filter(User.username == username).first()
        if user:
            query = query.filter(Invoice.rep_id == user.id)
    return query.order_by(Invoice.created_at.desc()).all()

@app.post("/api/invoices")
async def create_invoice(data: InvoiceCreate, db: Session = Depends(get_db)):
    # Auto-numbering logic
    last_inv = db.query(Invoice).order_by(Invoice.id.desc()).first()
    if last_inv:
        try:
            last_num = int(last_inv.id.split("-")[-1])
            new_id = f"INV-2026-{last_num + 1:03d}"
        except:
            new_id = f"INV-2026-{random.randint(100, 999)}"
    else:
        new_id = "INV-2026-001"
        
    # Tax Calculation (18%)
    tax = data.amount * 0.18
    total = data.amount + tax
    
    rep_id = None
    if data.rep_username:
        user = db.query(User).filter(User.username == data.rep_username).first()
        if user:
            rep_id = user.id

    new_invoice = Invoice(
        id=new_id,
        customer=data.customer,
        rep_id=rep_id,
        amount=data.amount,
        tax=tax,
        total=total,
        status=data.status,
        due_date=data.due_date or (datetime.utcnow() + timedelta(days=30))
    )
    db.add(new_invoice)
    db.commit()
    db.refresh(new_invoice)
    return new_invoice

@app.patch("/api/invoice/{inv_id}/status")
async def update_invoice_status(inv_id: str, status: str, db: Session = Depends(get_db)):
    invoice = db.query(Invoice).filter(Invoice.id == inv_id).first()
    if not invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
    invoice.status = status
    db.commit()
    return invoice

@app.get("/api/invoice/{inv_id}/pdf")
async def generate_pdf(inv_id: str, db: Session = Depends(get_db)):
    invoice = db.query(Invoice).filter(Invoice.id == inv_id).first()
    if not invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
        
    buffer = io.BytesIO()
    p = canvas.Canvas(buffer, pagesize=letter)
    
    # Simple Branded PDF Generation
    p.setFont("Helvetica-Bold", 16)
    p.drawString(40, 750, "BUSINESS HUB CENTRAL - INVOICE")
    p.setFont("Helvetica", 12)
    p.drawString(40, 730, f"Invoice ID: {invoice.id}")
    p.drawString(40, 715, f"Date: {invoice.created_at.strftime('%Y-%m-%d')}")
    p.drawString(40, 700, f"Status: {invoice.status.upper()}")
    
    p.line(40, 680, 550, 680)
    
    p.drawString(40, 660, "Bill To:")
    p.drawString(40, 645, invoice.customer)
    
    p.drawString(40, 600, "Description")
    p.drawString(400, 600, "Amount")
    p.line(40, 595, 550, 595)
    
    p.drawString(40, 575, "Business Services & Consultation")
    p.drawString(400, 575, f"${invoice.amount:,.2f}")
    
    p.line(40, 100, 550, 100)
    p.drawString(350, 80, f"Subtotal: ${invoice.amount:,.2f}")
    p.drawString(350, 65, f"Tax: ${invoice.tax:,.2f}")
    p.setFont("Helvetica-Bold", 14)
    p.drawString(350, 45, f"Total: ${invoice.total:,.2f}")
    
    p.showPage()
    p.save()
    
    buffer.seek(0)
    return Response(content=buffer.getvalue(), media_type="application/pdf", headers={
        "Content-Disposition": f"attachment; filename={inv_id}.pdf"
    })

# --- Reporting ---
@app.get("/api/reports/sales")
async def get_sales_report(
    rep_id: Optional[int] = None, 
    product_id: Optional[int] = None,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Sale)
    if rep_id: query = query.filter(Sale.rep_id == rep_id)
    if product_id: query = query.filter(Sale.product_id == product_id)
    # Date filtering logic can be added here
    
    sales = query.all()
    # Serialize results
    return [{"id": s.id, "amount": s.amount, "rep": s.rep.username, "product": s.product.name} for s in sales]

# --- WebSocket ---
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    db = SessionLocal()
    try:
        print("WebSocket connected, fetching dashboard data...")
        dash_data = await get_dashboard(db)
        print("Data fetched successfully, sending to client...")
        await websocket.send_text(json.dumps({"type": "INITIAL_DATA", "data": dash_data}))
        print("Initial data sent.")
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        print("WebSocket disconnected normally.")
        manager.disconnect(websocket)
    except Exception as e:
        print(f"WebSocket Error: {e}")
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
