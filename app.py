import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)  # Allows your React frontend to connect

try:
    client = MongoClient(os.getenv("MONGO_URI"))
    db = client.get_default_database()  # Connects to 'test'
    patients_collection = db["patients"]  # Targets the 'patients' collection
    print("🚀 Connected cleanly to MongoDB Atlas Cloud!")
except Exception as e:
    print(f"❌ Connection failed: {e}")

@app.route('/api/patients', methods=['GET'])
def get_patients():
    try:
        filter_params = {}
        block_filter = request.args.get('block')
        
        if block_filter:
            filter_params['block'] = block_filter

        # Sort by rrtScore descending (-1) to prioritize the highest scores
        cursor = patients_collection.find(filter_params).sort("rrtScore", -1)
        
        prioritized_patients = []
        for patient in cursor:
            prioritized_patients.append({
                "patientId": patient.get("patientId"),
                "patientName": patient.get("patientName"),
                "block": patient.get("block"),
                "wardNumber": patient.get("wardNumber"),
                "rrtScore": patient.get("rrtScore")
            })
            
        return jsonify(prioritized_patients), 200
    except Exception as e:
        print(f"❌ Backend Route Error: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)