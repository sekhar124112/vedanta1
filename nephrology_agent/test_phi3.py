import requests
import json

def test_phi3_connection():
    """Test direct connection to Phi3 model via Ollama"""
    
    # Test Ollama service
    try:
        response = requests.get("http://localhost:11434/api/tags")
        print(f"Ollama Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            models = [model['name'] for model in data.get('models', [])]
            print(f"Available models: {models}")
            
            if 'phi3:3.8b' in models:
                print("✅ Phi3:3.8b model is available")
                return True
            else:
                print("❌ Phi3:3.8b model not found")
                return False
        else:
            print("❌ Ollama service not responding")
            return False
            
    except Exception as e:
        print(f"❌ Error connecting to Ollama: {e}")
        return False

def test_phi3_chat():
    """Test chat with Phi3 model directly"""
    
    url = "http://localhost:11434/api/chat"
    
    payload = {
        "model": "phi3:3.8b",
        "messages": [
            {
                "role": "system",
                "content": "You are a helpful AI assistant specialized in nephrology and kidney health."
            },
            {
                "role": "user", 
                "content": "What are the early signs of kidney disease?"
            }
        ],
        "stream": False
    }
    
    try:
        response = requests.post(url, json=payload)
        print(f"Phi3 Chat Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            message = data.get('message', {}).get('content', 'No content')
            print(f"✅ Phi3 Response: {message[:200]}...")
            return True
        else:
            print(f"❌ Phi3 chat failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Error testing Phi3 chat: {e}")
        return False

if __name__ == "__main__":
    print("Testing Phi3 Model Connection...")
    print("=" * 50)
    
    print("\n1. Testing Ollama service and model availability:")
    ollama_ok = test_phi3_connection()
    
    if ollama_ok:
        print("\n2. Testing direct chat with Phi3:")
        chat_ok = test_phi3_chat()
        
        if chat_ok:
            print("\n✅ Phi3 model is fully connected and working!")
        else:
            print("\n❌ Phi3 model available but chat not working")
    else:
        print("\n❌ Phi3 model not properly connected")
        print("\nTo fix:")
        print("1. Install Ollama: https://ollama.ai")
        print("2. Run: ollama pull phi3:3.8b")
        print("3. Start Ollama service")
