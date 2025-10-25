from flask import Flask, render_template
import docker

app = Flask(__name__)

client = docker.from_env()

@app.route('/')
def index():
    containers_data = []
    try:
        running_containers = client.containers.list()
        for container in running_containers:
            stats = container.stats(stream=False) # Get a single stats snapshot
            containers_data.append({
                'id': container.id[:12],
                'name': container.name,
                'status': container.status,
                'image': container.image.tags[0] if container.image.tags else 'N/A',
                'cpu_usage': f"{stats['cpu_stats']['cpu_usage']['total_usage'] / stats['cpu_stats']['system_cpu_usage'] * 100:.2f}%" if 'system_cpu_usage' in stats['cpu_stats'] else 'N/A',
                'memory_usage': f"{stats['memory_stats']['usage'] / (1024 * 1024):.2f} MB" if 'usage' in stats['memory_stats'] else 'N/A'
            })
            # time.sleep(1) # Adjust polling interval as needed
            # render_template('index.html', containers=containers_data)
    except Exception as e:
        containers_data.append({'error': str(e)})
    return render_template('index.html', containers=containers_data)

if __name__ == '__main__':
    app.run(debug=True)