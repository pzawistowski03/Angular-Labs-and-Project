import subprocess

def main():
    subprocess.run(["docker", "compose", "-f", "docker-compose-front.yml", "up", "--build"])

if __name__ == "__main__":
    main()
