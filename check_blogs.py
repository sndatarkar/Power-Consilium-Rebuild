import json
data = json.load(open('older_blogs.json'))
print('Total older blogs:', len(data))
for b in data[:5]:
    print('  ' + b['date'] + ' | ' + b['title'] + ' | content length: ' + str(len(b.get('content', ''))))