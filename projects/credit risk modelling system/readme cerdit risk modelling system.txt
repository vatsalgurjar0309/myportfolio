🏦 Loan Prediction System

AI-powered loan approval prediction using Machine Learning

Developer: Vatsal Gurjar
Institution: pregrad


📌 About
This project predicts whether a loan application will be approved or rejected using machine learning. It analyzes 15+ criteria including age, employment, education, and financial history to make instant decisions with 85%+ accuracy.

🎯 Problem & Solution
Problem: Traditional loan approval takes days and is inconsistent
Solution: Automated ML system that predicts in seconds with high accuracy

💻 Technologies

Python 3.9+ - Programming language
Scikit-learn - Machine learning
Streamlit - Web interface
Pandas/NumPy - Data processing
XGBoost - Advanced ML


📊 Dataset

41,188 loan applications
60 features (personal, financial, employment data)
Binary target (Approved/Rejected)


🤖 Models & Results
I trained and compared 4 models:
ModelAccuracyLogistic Regression82.3%Decision Tree79.5%Random Forest ⭐85.4%XGBoost84.8%
Winner: Random Forest (best accuracy + reliability)

🚀 How to Run
Install dependencies:
bashpip install pandas numpy scikit-learn xgboost streamlit matplotlib seaborn joblib
Train the model:
Open and run simple_loan_prediction.ipynb in Jupyter
Launch the app:
bashstreamlit run app.py
Open browser at http://localhost:8501

📁 Project Files
📓 simple_loan_prediction.ipynb  - ML model training
🌐 app.py                        - Web application  
📊 loan_detection.csv            - Dataset
📁 models/                       - Saved models

✨ Features
✅ Analyzes 15+ applicant criteria
✅ Real-time predictions (< 1 second)
✅ Shows probability & confidence scores
✅ Professional web interface
✅ AI-generated insights

🎯 Key Findings
Most important factors for approval:

Education level
Previous campaign success
Credit default history
Employment status
Existing loan burden


📞 Contact
Vatsal Gurjar
Email: vatsalmgurjar@gmail.com


📄 Note
Created as Major Project for AI ML COURSE at PREGRAD