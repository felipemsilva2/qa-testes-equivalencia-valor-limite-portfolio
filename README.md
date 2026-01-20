# 🧪 Portfolio de Técnicas de Teste - QA

[![Tests](https://img.shields.io/badge/tests-53%20total-success)](.)
[![Techniques](https://img.shields.io/badge/t%C3%A9cnicas-2%20implementadas-blue)](.)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](.)
[![Jest](https://img.shields.io/badge/Jest-29+-green)](.)
[![Level](https://img.shields.io/badge/n%C3%ADvel-junior%20QA-blue)](.)

> Demonstração prática de técnicas de teste black-box aplicadas em projeto real

**Projeto Base**: Vrumi Connect (Marketplace de Autoescola)  
**Autor**: Felipe Silva  
**Objetivo**: Demonstrar conhecimento em técnicas de teste para portfólio profissional

---

## 📊 Resumo Executivo

| Técnica | Testes | Redução | Arquivo |
|---------|--------|---------|---------|
| **Particionamento de Equivalência** | 22 | 91% | [messageValidation.test.ts](./src/__tests__/messageValidation.test.ts) |
| **Análise de Valor Limite** | 31 | - | [bookingValidation.test.ts](./src/__tests__/bookingValidation.test.ts) |
| **TOTAL** | **53** | - | 2 arquivos |

---

## 🎯 Técnicas Implementadas

### 1. Particionamento de Equivalência (Equivalence Partitioning)

**Função Testada**: `validateMessage()` - Validação de mensagens de chat

**Problema**: Sem particionamento, teríamos que testar 200+ combinações de palavrões, URLs, telefones, etc.

**Solução**: Dividir inputs em 5 classes de equivalência:
1. Mensagem Válida
2. Mensagem Vazia/Nula
3. Profanação (Severidade Média)
4. Padrão Suspeito (Severidade Alta)
5. Múltiplas Violações

**Resultado**: **22 testes** cobrem todos os cenários (redução de 91%)

**Exemplo de Teste**:
```typescript
test('deve detectar palavra proibida simples', () => {
  const result = validateMessage('Isso é um palavrão1');
  
  expect(result.hasViolation).toBe(true);
  expect(result.severity).toBe('medium');
  expect(result.detectedWords).toContain('palavrão1');
});
```

---

### 2. Análise de Valor Limite (Boundary Value Analysis)

**Função Testada**: `validateBooking()` - Validação de agendamentos

**Problema**: Bugs frequentemente ocorrem nos limites (off-by-one errors)

**Solução**: Testar sistematicamente 6 valores para cada limite:
- Abaixo do mínimo (REJEITA)
- Exatamente no mínimo (ACEITA)
- Logo acima do mínimo (ACEITA)
- Logo abaixo do máximo (ACEITA)
- Exatamente no máximo (ACEITA)
- Acima do máximo (REJEITA)

**Limites Testados**:
- Duração (30-180 min)
- Antecedência (2-720h)
- Idade (18-100 anos)
- Tamanho Pacote (1-50 aulas)

**Resultado**: **31 testes** garantem cobertura completa de todas as fronteiras

**Exemplo de Teste**:
```typescript
test('deve ACEITAR duração EXATAMENTE no mínimo (30 min)', () => {
  const booking = { ...createValidBooking(), duration: 30 };
  const result = validateBooking(booking);
  
  expect(result.errors).not.toContain(`Duração mínima: 30 minutos`);
});
```

---

## 📁 Estrutura do Projeto

```
qa-testing-techniques-portfolio/
├── src/
│   ├── messageValidation.ts          # Função 1: Validação de mensagens
│   ├── bookingValidation.ts          # Função 2: Validação de agendamentos
│   └── __tests__/
│       ├── messageValidation.test.ts # 22 testes (Particionamento)
│       └── bookingValidation.test.ts # 31 testes (Valor Limite)
├── docs/
│   ├── EQUIVALENCE_PARTITIONING.md   # Explicação detalhada
│   └── BOUNDARY_VALUE_ANALYSIS.md    # Explicação detalhada
├── jest.config.js                     # Configuração Jest
├── package.json
└── README.md
```

---

## 🚀 Executando os Testes

### Instalação
```bash
npm install
```

### Executar todos os testes
```bash
npm test
```

### Executar com coverage
```bash
npm test -- --coverage
```

### Executar técnica específica
```bash
npm test -- messageValidation  # Particionamento
npm test -- bookingValidation  # Valor Limite
```

---

## 📈 Métricas de Qualidade

### Organização
- ✅ Testes agrupados por técnica
- ✅ Nomes descritivos (DEVE/REJEITAR/ACEITAR)
- ✅ Documentação inline completa
- ✅ Helper functions reutilizáveis

### Cobertura
- ✅ Happy path
- ✅ Error cases
- ✅ Edge cases
- ✅ Boundary values
- ✅ Múltiplas violações

### Manutenibilidade
- ✅ Testes independentes
- ✅ Constantes centralizadas
- ✅ Padrões consistentes
- ✅ Zero duplicação

---

## 💡 Aprendizados e Insights

### Particionamento de Equivalência
**Quando usar**: Funções com muitas combinações possíveis  
**Benefício**: Redução drástica no número de testes mantendo cobertura  
**Desafio**: Identificar corretamente as classes equivalentes

### Análise de Valor Limite
**Quando usar**: Validações numéricas com limites  
**Benefício**: Detecta off-by-one errors sistemicamente  
**Desafio**: Determinar se limites são inclusive ou exclusive

### Complementaridade
As duas técnicas se complementam:
- **Particionamento**: Define as CLASSES de comportamento
- **Valor Limite**: Testa os LIMITES entre as classes
- **Juntos**: Cobertura máxima com eficiência máxima

---

## 🎓 Conceitos Demonstrados

### Técnicas de Teste Black-Box
- Particionamento de Equivalência
- Análise de Valor Limite
- Testes de Edge Cases
- Testes de Múltiplas Condições

### Best Practices
- Padrão AAA (Arrange, Act, Assert)
- Helper functions
- Nomes descritivos
- Documentação inline
- Organização por técnica

### TypeScript & Jest
- Interfaces e tipos
- Jest matchers
- Testes parametrizados
- Coverage reports

---

## 🌟 Diferencial deste Portfólio

### Código Real, Não Tutorial
- ✅ Funções de projeto em produção (Vrumi)
- ✅ Regras de negócio autênticas
- ✅ Complexidade real

### Estratégia Documentada
- ✅ Explicação de cada técnica
- ✅ Justificativa das decisões
- ✅ Comparação antes/depois

### Profissionalismo
- ✅ README completo
- ✅ Organização clara
- ✅ Métricas documentadas
- ✅ Código limpo e comentado

---

## 📚 Próximas Técnicas (Roadmap)

- [ ] **Tabela de Decisão** - Regras de negócio complexas
- [ ] **Testes de Estado** - Máquinas de estado
- [ ] **Testes de Fluxo** - Jornadas do usuário
- [ ] **Pairwise Testing** - Combinações de parâmetros

---

## 👤 Sobre Mim

**Felipe Silva** - Engenheiro de QA Júnior  
📍 Aprendendo técnicas avançadas de teste e construindo portfólio

- GitHub: [@felipemsilva2](https://github.com/felipemsilva2)
- Email: felipedcl@icloud.com
- Meta: Vaga de QA Automation Engineer em 2026

**Procurando por**: Vagas de QA entry-level, mentoria, feedback técnico

💬 *Feedback é bem-vindo! Estou aqui para aprender.*

---

## 📄 Licença

MIT License - Sinta-se livre para usar este projeto para aprendizado!

---

**Última Atualização**: 20 de Janeiro de 2026  
**Status**: ✅ Portfolio Ativo - 53 Testes Implementados
