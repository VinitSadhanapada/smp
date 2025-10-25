sudo docker build -t smp/mqsubscriber .
sudo docker run -d -it --restart unless-stopped --network host --name mqsubscriber smp/mqsubscriber