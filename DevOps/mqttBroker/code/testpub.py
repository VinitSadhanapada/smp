import paho.mqtt.client as mqtt
import time

def on_connect(client, userdata, flags, rc):
    print(f"Connected with result code {rc}")

# Create an MQTT client instance
client = mqtt.Client()
client.username_pw_set('mquser','Mahadev@123')
client.on_connect = on_connect

# Connect to the Mosquitto broker
# Replace "localhost" with your broker's IP or hostname if needed
client.connect("localhost", 1883, 60)

# Start the loop in a non-blocking way to allow publishing
client.loop_start()

# Publish a message
topic = "meter/readings"
message = "{}"
client.publish(topic, message)
print(f"Published '{message}' to topic '{topic}'")

# Wait for a moment to ensure the message is sent
time.sleep(1)

# Disconnect from the broker
client.loop_stop()
client.disconnect()