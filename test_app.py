import pytest
from app import app

def test_home():
    client = app.test_client()
    response = client.get('/')
    assert response.status_code == 200
    assert b'DevSecOps Multiplication Table' in response.data

def test_health_api():
    client = app.test_client()
    response = client.get('/api/health')
    assert response.status_code == 200
    data = response.get_json()
    assert data['status'] == 'healthy'
    assert 'Multiplication Table API' in data['message']

def test_table_api():
    client = app.test_client()
    response = client.get('/api/table/5')
    assert response.status_code == 200
    data = response.get_json()
    assert data['number'] == 5
    assert len(data['table']) == 10  # 1 to 10
    assert data['table'][0]['equation'] == '5 × 1 = 5'
    assert data['table'][4]['equation'] == '5 × 5 = 25'
    assert data['table'][9]['equation'] == '5 × 10 = 50'

def test_table_validation():
    client = app.test_client()
    # Test invalid number (too high)
    response = client.get('/api/table/101')
    assert response.status_code == 400
    data = response.get_json()
    assert 'error' in data
    assert 'must be between 1 and 100' in data['error']
    
    # Test invalid number (too low)
    response = client.get('/api/table/0')
    assert response.status_code == 400
    data = response.get_json()
    assert 'error' in data

def test_table_edge_cases():
    client = app.test_client()
    # Test minimum valid number
    response = client.get('/api/table/1')
    assert response.status_code == 200
    data = response.get_json()
    assert data['number'] == 1
    assert data['table'][0]['equation'] == '1 × 1 = 1'
    
    # Test maximum valid number
    response = client.get('/api/table/100')
    assert response.status_code == 200
    data = response.get_json()
    assert data['number'] == 100
    assert data['table'][9]['equation'] == '100 × 10 = 1000'
