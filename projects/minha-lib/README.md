# 📦 ILC Integrator UI Library

**ILC Integrator UI Library** é uma biblioteca privada de componentes desenvolvida em **Angular**, criada para acelerar o desenvolvimento de aplicações com base em uma interface padronizada, modular e adaptável às diversas necessidades dos clientes.

> ⚠️ Esta biblioteca é de uso privado e distribuída via **GitHub Packages**.

---

## 🧩 Componentes Disponíveis

A biblioteca inclui uma variedade de componentes reutilizáveis e personalizáveis:

- 🎨 **Cores**: Paleta de cores institucional e utilitárias
- 🔘 **Botões**: Estilos padrão, ícones, tamanhos e variantes
- 🖼️ **Ícones**: Conjunto de ícones SVG prontos para uso
- 🗂️ **Cards**: Diferentes templates de apresentação
- 📊 **Tabelas**: Suporte a ordenação, paginação e customização
- 📋 **Formulários**: Campos reativos, validações, máscaras
- 🧭 **Navegação**: Menus laterais, superiores e breadcrumbs
- 🔄 **Passo a Passo (Wizard)**: Fluxos multi-etapas
- 📦 **Modal**: Janela de diálogo customizável
- 📝 **Texto**: Estilos tipográficos padronizados
- 🖼️ **Imagem (Logo)**: Logos institucionais
- 📱 **Mobile**: Navegação e formulários responsivos

---

## ⚙️ Instalação

Esta biblioteca é distribuída via **GitHub Packages**. Para instalar, adicione o seguinte ao seu projeto Angular:

1. Configure seu `.npmrc`:

```bash
//npm.pkg.github.com/:_authToken=SEU_TOKEN_GITHUB
@ilc-integrator:registry=https://npm.pkg.github.com
```
2. Instale o pacote:

npm install @ilc-integrator/minha-lib

## Uso Básico

Importe o módulo no seu AppModule ou no módulo específico onde deseja utilizar os componentes:


import { ILCUiModule } from '@ilc-integrator/ui-library';

```
@NgModule({
  imports: [ILCUiModule]
})
export class AppModule {}
```
Use os componentes diretamente no HTML:

```
<ilc-button label="Clique aqui"></ilc-button>

```

## Responsividade

Todos os componentes são responsivos e adaptáveis para ambientes mobile e desktop, com suporte a variações dinâmicas de layout baseadas em templates pré-definidos e personalizáveis conforme o projeto do cliente.


## Acesso e Licença

Esta biblioteca é propriedade da ILC Integrator e não deve ser distribuída publicamente.

- Uso exclusivo em projetos autorizados pela empresa.

- Requer autenticação via token pessoal do GitHub.

- Licença Interna Corporativa.

## Suporte

Para dúvidas ou sugestões, entre em contato com a equipe de desenvolvimento da ILC Integrator ou abra uma issue privada no repositório GitHub.

© 2025 ILC Integrator - Todos os direitos reservados.




