export function sushiLoader() {
  return fetch("https://6a43f5126dba791499aba989.mockapi.io/api/sushi")
    .then((response) => {
      return response.json();
    });
}