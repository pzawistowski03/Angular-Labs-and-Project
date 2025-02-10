import subprocess

def main():
    subprocess.run(["docker", "compose", "-f", "docker-compose.yml", "up", "--build", "--watch"])

if __name__ == "__main__":
    main()
