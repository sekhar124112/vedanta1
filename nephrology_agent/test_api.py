import requests
import json

def test_chat_endpoint():
    url = "http://localhost:8002/api/chat"
    
    payload = {
        "message": "hello",
        "conversation_history": []
    }
    
    headers = {
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(url, json=payload, headers=headers)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Chat Response: {data.get('response', 'No response field')}")
        else:
            print(f"Error: {response.status_code} - {response.text}")
            
    except Exception as e:
        print(f"Request failed: {e}")

def test_health_endpoint():
    url = "http://localhost:8002/health"
    
    try:
        response = requests.get(url)
        print(f"Health Status: {response.status_code}")
        print(f"Health Response: {response.text}")
    except Exception as e:
        print(f"Health check failed: {e}")

if __name__ == "__main__":
    print("Testing Nephrology API...")
    print("\n1. Testing health endpoint:")
    test_health_endpoint()
    
    print("\n2. Testing chat endpoint:")
    test_chat_endpoint()
