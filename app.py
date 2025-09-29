from flask import Flask, jsonify, render_template, request
import os

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/health')
def health():
    return jsonify({'status': 'healthy', 'message': 'DevSecOps Multiplication Table API is running!'})

@app.route('/api/table/<int:number>')
def get_table(number):
    """Generate multiplication table for given number"""
    if number < 1 or number > 100:
        return jsonify({'error': 'Number must be between 1 and 100'}), 400
    
    table = []
    for i in range(1, 11):
        table.append({
            'equation': f"{number} × {i} = {number * i}",
            'result': number * i
        })
    
    return jsonify({
        'number': number,
        'table': table,
        'message': f'Multiplication table for {number}'
    })

if __name__ == '__main__':
    app.run(debug=True)
# Export the app for Vercel
application = app