const fetchWithRetries = async (url, retires) => {
    for (let i = 0; i < retires; i++) {
        try {
            const res = await fetch(url)
            const data = await res.json();
            return data;
        } catch (error) {
            if (i === retires - 1) {
                throw new Error(error.message)
            }
            console.log("Retrying to fetch again");
        }
    }
}

fetchWithRetries('https://jsonplaceholder.typicsode.com/comments', 3)
  .then(data => console.log(data))
  .catch(error => console.error('Failed to fetch data:', error));