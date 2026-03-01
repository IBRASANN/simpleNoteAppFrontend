import requests
r = requests.post('http://localhost:8080/api/notes', auth=('alice','1234'), json={'text':'first note'})
print(r.status_code, r.text)
