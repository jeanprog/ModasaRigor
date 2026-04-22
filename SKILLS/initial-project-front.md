🧠 React Architecture + Component Pattern (FINAL 2026 — FULL + LEAN)
🧱 1. Estrutura Base (ÚNICA)

👉 você NÃO muda isso

src/
│
├── app/
│   ├── providers/
│   ├── router/
│   └── store/
│
├── features/
│   ├── auth/
│   ├── product/
│   └── user/
│
├── shared/
│   ├── components/
│   │   ├── ui/
│   │   └── feedback/
│   ├── hooks/
│   ├── utils/
│   └── types/
│
├── infrastructure/
│   ├── http/
│   └── storage/
│
└── main.tsx
🧠 2. REGRA MAIS IMPORTANTE (decisão de complexidade)
🔥 Use LEAN por padrão
🔺 Use FULL apenas quando necessário
⚡ 3. FEATURE (LEAN — PADRÃO DEFAULT)
features/product/
│
├── product.page.tsx
├── product.component.tsx
├── product.hook.ts
├── product.service.ts
├── product.types.ts
└── index.ts
✔ Vantagens
IA gera fácil
Menos arquivos
Mais rápido
Menos acoplamento acidental
🧱 4. FEATURE (FULL — quando escalar)
features/product/
│
├── components/
├── hooks/
├── services/
├── domain/
├── pages/
├── mappers/
└── index.ts
🚨 Quando migrar para FULL

Só quando tiver:

arquivos grandes (+300 linhas)
regra de negócio complexa
muita transformação de dados
reutilização pesada
🧠 5. COMPONENT PATTERN (OBRIGATÓRIO)
✔ SEMPRE ASSIM
type Props = {
  title: string
}

export const ProductComponent = ({ title }: Props) => {
  return <h1>{title}</h1>
}
❌ PROIBIDO
function Component(props) {}
const Component = (props) => {}
const Component = ({ ...props }) => {}
🧩 6. TIPOS DE COMPONENTES
1. UI Component (shared)
type Props = {
  children: React.ReactNode
  isLoading?: boolean
}

export const Button = ({ children, isLoading }: Props) => {
  return (
    <button>
      {isLoading ? 'Carregando...' : children}
    </button>
  )
}
2. Feature Component
import { useProduct } from './product.hook'

export const ProductComponent = () => {
  const { data, isLoading } = useProduct()

  if (isLoading) return <span>Loading...</span>

  return (
    <div>
      {data?.map(({ id, name }) => (
        <div key={id}>{name}</div>
      ))}
    </div>
  )
}
3. Page (orquestrador)
export const ProductPage = () => {
  return <ProductComponent />
}
🔁 7. FLUXO (SIMPLIFICADO)
Page → Component → Hook → Service

👉 API fica dentro do service

🧠 8. HOOK (Application Layer)
import { useQuery } from '@tanstack/react-query'
import { productService } from './product.service'

export const useProduct = () => {
  return useQuery({
    queryKey: ['product'],
    queryFn: productService.getAll
  })
}
🌐 9. SERVICE
import { http } from '@/infrastructure/http/http'

export const productService = {
  getAll: async () => {
    const { data } = await http.get('/products')
    return data
  }
}
🔐 10. INTERCEPTOR (GLOBAL)
http.interceptors.request.use((config) => {
  const token = authStore.getState().token

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})
🧠 11. DOMAIN (SÓ SE PRECISAR)

👉 NÃO usar por padrão

export type Product = {
  id: string
  name: string
  price: number
}
🔄 12. MAPPER (SÓ SE API FOR RUIM)
export const mapProduct = (data: any): Product => {
  return {
    id: data.id,
    name: data.nome,
    price: data.valor
  }
}
🧪 13. PADRÃO DE UI STATES
if (isLoading) return <Spinner />
if (error) return <Error />

return <Content />
🧠 14. REGRAS DE SIMPLIFICAÇÃO (CRÍTICAS)
🔥 NÃO criar pastas cedo demais

❌ errado:

components/
hooks/
services/
domain/
mappers/

✔ correto:

product.hook.ts
product.service.ts
🔥 shared só quando reutilizar
🔥 evitar abstração prematura
⚠️ 15. ANTI-PATTERNS

❌ API no component
❌ useEffect gigante
❌ lógica no JSX
❌ props demais
❌ arquitetura complexa sem necessidade

🧠 16. IMPORTS
import { Button } from '@/shared/components'
🔥 17. BARREL EXPORT
export * from './product.page'
export * from './product.component'
🧠 18. REGRA DE SENIORIDADE (REAL)
Component → burro
Hook → cérebro
Service → externo
Domain → opcional
🚀 19. CHECKLIST FINAL

✔ Arrow function
✔ Props desestruturadas
✔ Tipagem explícita
✔ Feature-based
✔ Estrutura lean por padrão
✔ Evolução sob demanda
✔ Sem overengineering

🏁 TL;DR FINAL (O MAIS IMPORTANTE)

👉 Você NÃO começa com arquitetura complexa
👉 Você começa simples e evolui

💡 INSIGHT FINAL (nível senior mesmo)

A melhor arquitetura hoje não é a mais “correta”

👉 é a que equilibra simplicidade + escala + velocidade