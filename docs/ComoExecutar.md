
## 🚀 Como Executar o Projeto

### 1. Configuração do Backend (Django)

1.  **Ambiente Virtual**: Navegue até a pasta `backend/` e crie o ambiente para isolar as dependências:
    ```bash
    python -m venv .venv
    .\.venv\Scripts\activate
    ```
2.  **Instalação**: Instale o Django, Django REST Framework, e as bibliotecas de CORS e JWT:
    ```bash
    pip install django djangorestframework django-cors-headers djangorestframework-simplejwt psycopg2
    ```
3.  **Banco de Dados**: Certifique-se de que o **PostgreSQL** está rodando com a base `mini_ifood_db` criada.
4.  **Migrações e Execução**:
    ```bash
    python manage.py migrate
    python manage.py runserver
    ```

### 2. Configuração do Frontend (React)

1.  **Instalação**: Navegue até a pasta `frontend/` e instale as dependências do Node:
    ```bash
    npm install
    ```
2.  **Execução**: Inicie o servidor de desenvolvimento do Vite:
    ```bash
    npm run dev
    ```
    *O sistema estará disponível em `http://localhost:5173`.*
