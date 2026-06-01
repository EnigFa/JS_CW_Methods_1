import PostType from "./PostType.js";

class RestClient {
  private static readonly _URL: string = "http://localhost:3000/posts";

  public static async getPosts(): Promise<PostType[]> {
    const response = await fetch(RestClient._URL);
    const data = await response.json();
    return data;
  }

  public static async addPost(post: PostType): Promise<PostType> {
    const response = await fetch(RestClient._URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    });

    const data = await response.json();
    return data;
  }

  public static async deletePost(id: number): Promise<void> {
    await fetch(`${RestClient._URL}/${id}`, {
      method: "DELETE",
    });
  }

  public static async updatePost(post: PostType): Promise<PostType> {
    const response = await fetch(`${RestClient._URL}/${post.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    });

    const data = await response.json();
    return data;
  }
}

export default RestClient;
