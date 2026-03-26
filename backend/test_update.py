import requests
import time
import random

API_URL = "http://localhost:8000/api/update"

def send_update():
    new_revenue = random.randint(60000, 75000)
    new_deals = random.randint(110, 130)
    
    data = {
        "metrics": [
            {"label": "Revenue MTD", "value": f"${new_revenue:,}", "change": "+15.2%", "up": True, "icon": "DollarSign"},
            {"label": "Active Deals", "value": str(new_deals), "change": "+12", "up": True, "icon": "TrendingUp"},
            {"label": "Stock Items", "value": "1,247", "change": "-3 low", "up": False, "icon": "Package"},
            {"label": "Open Invoices", "value": "28", "change": "$48.2K", "up": True, "icon": "FileText"},
        ],
        "recentDeals": [
            {"name": "New Corp " + str(random.randint(1,100)), "rep": "Sarah K.", "value": "$30,000", "stage": "Proposal", "probability": "80%"},
            {"name": "TechVentures", "rep": "James L.", "value": "$18,200", "stage": "Negotiation", "probability": "85%"},
            {"name": "GlobalTrade", "rep": "Maria R.", "value": "$45,000", "stage": "Qualified", "probability": "40%"},
            {"name": "StartupXYZ", "rep": "David M.", "value": "$12,800", "stage": "Closed", "probability": "100%"},
            {"name": "MegaCorp", "rep": "Sarah K.", "value": "$67,000", "stage": "Lead", "probability": "15%"},
        ]
    }
    
    try:
        response = requests.post(API_URL, json=data)
        if response.status_code == 200:
            print(f"Successfully broadcasted update: Revenue=${new_revenue}, Deals={new_deals}")
        else:
            print(f"Failed to update: {response.status_code}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    print("Sending a real-time update to the dashboard...")
    send_update()
