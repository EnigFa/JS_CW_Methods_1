import PostType from "./PostType.js";
import RestClient from "./RestClient.js";

const form = document.getElementById("post-form") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const viewsInput = document.getElementById("views") as HTMLInputElement;
const postsContainer = document.getElementById("posts") as HTMLDivElement;

async function renderPosts(): Promise<void> {
  const posts = await RestClient.getPosts();

  postsContainer.innerHTML = "";

  posts.forEach((post: PostType) => {
    const postBlock = document.createElement("div");
    postBlock.className = "post-card";

    const titleElement = document.createElement("h3");
    titleElement.textContent = post.title;

    const viewsElement = document.createElement("p");
    viewsElement.textContent = `Перегляди: ${post.views}`;

    const actionsBlock = document.createElement("div");
    actionsBlock.className = "actions";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Видалити";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", async () => {
      if (post.id !== undefined) {
        await RestClient.deletePost(post.id);
        await renderPosts();
      }
    });

    const editButton = document.createElement("button");
    editButton.textContent = "Редагувати";
    editButton.className = "edit-btn";

    editButton.addEventListener("click", async () => {
      if (post.id === undefined) {
        return;
      }

      const newTitle = prompt("Новий заголовок", post.title);
      const newViews = prompt("Кількість переглядів", String(post.views));

      if (newTitle === null || newViews === null) {
        return;
      }

      const updatedPost: PostType = {
        id: post.id,
        title: newTitle,
        views: Number(newViews),
      };

      await RestClient.updatePost(updatedPost);
      await renderPosts();
    });

    actionsBlock.append(deleteButton);
    actionsBlock.append(editButton);

    postBlock.append(titleElement);
    postBlock.append(viewsElement);
    postBlock.append(actionsBlock);

    postsContainer.append(postBlock);
  });
}

form.addEventListener("submit", async (event: Event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const views = Number(viewsInput.value);

  if (title === "" || Number.isNaN(views)) {
    return;
  }

  const post: PostType = {
    title: title,
    views: views,
  };

  await RestClient.addPost(post);

  form.reset();

  await renderPosts();
});

renderPosts();
