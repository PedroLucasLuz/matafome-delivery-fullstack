

# 🍔 MataFome Delivery - Full Stack Project
O MataFome é um sistema de delivery completo desenvolvido para aprendizado de tecnologias modernas de mercado. O projeto utiliza uma arquitetura desacoplada, onde um backend robusto em Django serve dados via API para um frontend reativo em React
.
## 🛠️ Tecnologias Utilizadas (Stack)
- Frontend: React (Vite), Tailwind CSS, Axios, React Router.
- Backend: Django, Django REST Framework (DRF), JWT Authentication.
- Banco de Dados: PostgreSQL.

📂 Estrutura do Projeto
O projeto é organizado em diretórios específicos para garantir a separação de responsabilidades e escalabilidade:
``` 
projeto-mini-ifood/
├── backend/     # API Django e lógica de negócios
├── frontend/    # Interface React e consumo de API
└── docs/        # Documentação técnica e guias
```
---

## ✅ Progresso Atual (Módulos Concluídos)

### Módulo 1 ao 3: Estabilização do Core
*   Configuração do ambiente de desenvolvimento fora de pastas sincronizadas (como OneDrive) para evitar erros de permissão.
*   Criação do modelo de **Produtos** no PostgreSQL com suporte a imagens de alta qualidade.
*   Configuração do **CORS** para permitir que o React (porta 5173) se comunique com o Django (porta 8000).

### Módulo 4 e 5: Interface e Consumo de API
*   **Componentização**: Criação de `ProductCard`, `Navbar` e `Footer` reutilizáveis com **Tailwind CSS**.
*   **Estado Global**: Implementação do carrinho de compras usando `useState` e persistência no `localStorage` do navegador.
*   **Lógica de Negócio**: Sistema de cálculo de total automático e controle de quantidade por item.
*   **Navegação**: Uso de `React Router` para transição instantânea entre o cardápio e o carrinho.

---

## 💡 Boas Práticas Aplicadas

*   **Clean Code**: Refatoração completa para remover comentários desnecessários e manter o código autoexplicativo.
*   **Tratamento de Erros (Anti-NaN)**: Implementação de "trava de segurança" (`|| 0`) em cálculos de quantidade para evitar erros matemáticos no JavaScript quando o valor está indefinido.
*   **UX/UI**: Uso de alertas animados de confirmação ("BOA ESCOLHA!") e layouts responsivos para dispositivos móveis .

## ⏭️ Próximos Passos
**Autenticação JWT**, onde protegeremos as rotas de finalização de pedido e criaremos o sistema de login e cadastro de clientes.

