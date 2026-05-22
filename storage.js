async function saveToLocal(data) {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts")
    let data = await response.json();
 
    localStorage.setItem("userPosts", JSON.stringify(data));
    console.log(data);

  } catch (err) {
    console.error(err);
  }
}
saveToLocal();
export default saveToLocal;