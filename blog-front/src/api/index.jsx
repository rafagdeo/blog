export async function loadCategories() {
  const response = await fetch('/api/categories/');

  if (!response.ok) {
    throw new Error(`Erro HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data.message;
}

export async function loadArticles() {
  const { posts } = await loadArticlesPage();
  return posts;
}

export async function loadArticlesPage(page = 1, limit = 10) {
  const response = await fetch(`/api/articles?page=${page}&limit=${limit}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Erro HTTP: ${response.status}`);
  }

  return {
    posts: data.message,
    pagination: data.pagination,
  };
}

export async function loadArticle(id) {
  const response = await fetch(`/api/articles/${id}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Erro HTTP: ${response.status}`);
  }

  return data.message;
}

export async function createCategoryApi(name) {
  const response = await fetch('/api/create-category', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Erro HTTP: ${response.status}`);
  }
  return data.message;
}

export async function createArtigo(formData, accessToken) {
  const response = await fetch('/api/create-post', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Erro HTTP: ${response.status}`);
  }

  return data.message;
}

export async function loginUser(dataUser) {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dataUser),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Erro HTTP: ${response.status}`);
  }

  return data;
}

export async function getCategoryWithPosts(slug) {
  const response = await fetch(`/api/categories/${encodeURIComponent(slug)}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Erro HTTP: ${response.status}`);
  }

  return data.message;
}

//auth
export async function verificarSessao(accessToken) {
  const resposta = await fetch('/api/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!resposta.ok) {
    throw new Error('Não foi possível validar a sessão');
  }

  const dados = await resposta.json();

  return dados;
}
