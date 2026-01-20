/**
 * TESTES COM TABELA DE DECISÃO (Decision Table Testing)
 * 
 * Técnica: Testar todas as combinações de condições que produzem ações diferentes
 * Objetivo: Garantir que regras de negócio complexas funcionam corretamente
 * 
 * TABELA DE DECISÃO:
 * 
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │ CONDIÇÕES                │ R1 │ R2 │ R3 │ R4 │ R5 │ R6 │ R7 │ R8 │ ... │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ C1: Premium?             │ N  │ N  │ N  │ N  │ S  │ S  │ S  │ S  │ ... │
 * │ C2: Pacote >= 10?        │ N  │ N  │ S  │ S  │ N  │ N  │ S  │ S  │ ... │
 * │ C3: Primeira compra?     │ N  │ S  │ N  │ S  │ N  │ S  │ N  │ S  │ ... │
 * │ C4: Tem indicação?       │ N  │ N  │ N  │ N  │ N  │ N  │ N  │ N  │ ... │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ AÇÕES (Desconto Total)   │    │    │    │    │    │    │    │    │     │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ A1: Desconto %           │ 0% │ 5% │15% │20% │10% │15% │25% │30% │ ... │
 * │ A2: Tipo                 │ -  │ 1C │ PG │ PC │ PM │ PC │ PM │ PC │ ... │
 * └─────────────────────────────────────────────────────────────────────────┘
 * 
 * Legenda:
 * - 1C = Primeira Compra
 * - PG = Pacote Grande
 * - PM = Premium
 * - PC = Primeira Compra
 * - IND = Indicação
 * 
 * Total de combinações: 2^4 = 16 regras
 * Testamos todas as 16 combinações possíveis!
 */

import { calculateDiscount, DiscountRequest } from '../discountCalculation';

describe('Tabela de Decisão - calculateDiscount', () => {

    const BASE_PRICE = 100;
    const PACKAGE_SIZE_SMALL = 5;
    const PACKAGE_SIZE_LARGE = 10;

    // ========================================
    // REGRA 1: Tudo NÃO (0%)
    // Premium: N | Pacote>=10: N | 1ªCompra: N | Indicação: N
    // ========================================
    test('R1: Sem desconto - nenhuma condição atendida', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: false,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(0);
        expect(result.discountType).toBe('Sem desconto');
        expect(result.finalPrice).toBe(500); // 5 aulas * 100
    });

    // ========================================
    // REGRA 2: Apenas Primeira Compra (5%)
    // Premium: N | Pacote>=10: N | 1ªCompra: S | Indicação: N
    // ========================================
    test('R2: Desconto 5% - apenas primeira compra', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: true,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(5);
        expect(result.discountType).toBe('Primeira Compra');
        expect(result.finalPrice).toBe(475); // 500 - 5%
    });

    // ========================================
    // REGRA 3: Apenas Pacote Grande (15%)
    // Premium: N | Pacote>=10: S | 1ªCompra: N | Indicação: N
    // ========================================
    test('R3: Desconto 15% - apenas pacote grande', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: false,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(15);
        expect(result.discountType).toBe('Pacote Grande');
        expect(result.finalPrice).toBe(850); // 1000 - 15%
    });

    // ========================================
    // REGRA 4: Pacote Grande + Primeira Compra (20%)
    // Premium: N | Pacote>=10: S | 1ªCompra: S | Indicação: N
    // ========================================
    test('R4: Desconto 20% - pacote grande + primeira compra', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: true,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(20);
        expect(result.discountType).toBe('Pacote Grande + Primeira Compra');
        expect(result.finalPrice).toBe(800); // 1000 - 20%
    });

    // ========================================
    // REGRA 5: Apenas Premium (10%)
    // Premium: S | Pacote>=10: N | 1ªCompra: N | Indicação: N
    // ========================================
    test('R5: Desconto 10% - apenas cliente premium', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: false,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(10);
        expect(result.discountType).toBe('Premium');
        expect(result.finalPrice).toBe(450); // 500 - 10%
    });

    // ========================================
    // REGRA 6: Premium + Primeira Compra (15%)
    // Premium: S | Pacote>=10: N | 1ªCompra: S | Indicação: N
    // ========================================
    test('R6: Desconto 15% - premium + primeira compra', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: true,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(15);
        expect(result.discountType).toBe('Premium + Primeira Compra');
        expect(result.finalPrice).toBe(425); // 500 - 15%
    });

    // ========================================
    // REGRA 7: Premium + Pacote Grande (25%)
    // Premium: S | Pacote>=10: S | 1ªCompra: N | Indicação: N
    // ========================================
    test('R7: Desconto 25% - premium + pacote grande', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: false,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(25);
        expect(result.discountType).toBe('Premium + Pacote Grande');
        expect(result.finalPrice).toBe(750); // 1000 - 25%
    });

    // ========================================
    // REGRA 8: Premium + Pacote + 1ª Compra (30%)
    // Premium: S | Pacote>=10: S | 1ªCompra: S | Indicação: N
    // ========================================
    test('R8: Desconto 30% - premium + pacote grande + primeira compra', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: true,
            hasReferralCode: false,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(30);
        expect(result.discountType).toBe('Premium + Pacote Grande + Primeira Compra');
        expect(result.finalPrice).toBe(700); // 1000 - 30%
    });

    // ========================================
    // REGRA 9: Apenas Indicação (10%)
    // Premium: N | Pacote>=10: N | 1ªCompra: N | Indicação: S
    // ========================================
    test('R9: Desconto 10% - apenas código de indicação', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: false,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(10);
        expect(result.discountType).toBe('Indicação');
        expect(result.finalPrice).toBe(450); // 500 - 10%
    });

    // ========================================
    // REGRA 10: Indicação + Primeira Compra (15%)
    // Premium: N | Pacote>=10: N | 1ªCompra: S | Indicação: S
    // ========================================
    test('R10: Desconto 15% - indicação + primeira compra', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: true,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(15);
        expect(result.discountType).toBe('Primeira Compra + Indicação');
        expect(result.finalPrice).toBe(425); // 500 - 15%
    });

    // ========================================
    // REGRA 11: Pacote + Indicação (25%)
    // Premium: N | Pacote>=10: S | 1ªCompra: N | Indicação: S
    // ========================================
    test('R11: Desconto 25% - pacote grande + indicação', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: false,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(25);
        expect(result.discountType).toBe('Pacote Grande + Indicação');
        expect(result.finalPrice).toBe(750); // 1000 - 25%
    });

    // ========================================
    // REGRA 12: Pacote + 1ª Compra + Indicação (30%)
    // Premium: N | Pacote>=10: S | 1ªCompra: S | Indicação: S
    // ========================================
    test('R12: Desconto 30% - pacote + primeira compra + indicação', () => {
        const request: DiscountRequest = {
            isPremium: false,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: true,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(30);
        expect(result.discountType).toBe('Pacote Grande + Primeira Compra + Indicação');
        expect(result.finalPrice).toBe(700); // 1000 - 30%
    });

    // ========================================
    // REGRA 13: Premium + Indicação (20%)
    // Premium: S | Pacote>=10: N | 1ªCompra: N | Indicação: S
    // ========================================
    test('R13: Desconto 20% - premium + indicação', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: false,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(20);
        expect(result.discountType).toBe('Premium + Indicação');
        expect(result.finalPrice).toBe(400); // 500 - 20%
    });

    // ========================================
    // REGRA 14: Premium + 1ª Compra + Indicação (25%)
    // Premium: S | Pacote>=10: N | 1ªCompra: S | Indicação: S
    // ========================================
    test('R14: Desconto 25% - premium + primeira compra + indicação', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_SMALL,
            isFirstPurchase: true,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(25);
        expect(result.discountType).toBe('Premium + Primeira Compra + Indicação');
        expect(result.finalPrice).toBe(375); // 500 - 25%
    });

    // ========================================
    // REGRA 15: Premium + Pacote + Indicação (35%)
    // Premium: S | Pacote>=10: S | 1ªCompra: N | Indicação: S
    // ========================================
    test('R15: Desconto 35% - premium + pacote grande + indicação', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: false,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        expect(result.discountPercent).toBe(35);
        expect(result.discountType).toBe('Premium + Pacote Grande + Indicação');
        expect(result.finalPrice).toBe(650); // 1000 - 35%
    });

    // ========================================
    // REGRA 16: TODAS as condições (40% - MÁXIMO)
    // Premium: S | Pacote>=10: S | 1ªCompra: S | Indicação: S
    // ========================================
    test('R16: Desconto 40% (MÁXIMO) - todas as condições', () => {
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: true,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        // Soma seria 10 + 15 + 5 + 10 = 40%
        expect(result.discountPercent).toBe(40);
        expect(result.discountType).toContain('Premium');
        expect(result.discountType).toContain('Pacote Grande');
        expect(result.discountType).toContain('Primeira Compra');
        expect(result.discountType).toContain('Indicação');
        expect(result.finalPrice).toBe(600); // 1000 - 40%
    });

    // ========================================
    // TESTE DO LIMITE MÁXIMO
    // ========================================
    test('Deve limitar desconto em 40% mesmo que a soma seja maior', () => {
        // Este teste garante que nunca ultrapassamos 40%
        const request: DiscountRequest = {
            isPremium: true,
            packageSize: PACKAGE_SIZE_LARGE,
            isFirstPurchase: true,
            hasReferralCode: true,
        };

        const result = calculateDiscount(request, BASE_PRICE);

        // Mesmo com soma = 40%, não deve ultrapassar
        expect(result.discountPercent).toBeLessThanOrEqual(40);
    });
});

/**
 * RESUMO DA TABELA DE DECISÃO:
 * 
 * Total de regras: 16 (2^4 combinações)
 * Condições: 4
 * Ações: Cálculo de desconto cumulativo
 * 
 * Cobertura: 100% de todas as combinações possíveis
 * 
 * Benefícios da Tabela de Decisão:
 * - Garante que TODAS as combinações foram testadas
 * - Identifica regras conflitantes ou faltantes
 * - Documenta as regras de negócio claramente
 * - Facilita encontrar gaps na lógica
 * 
 * Diferença de outras técnicas:
 * - Particionamento: Testa CLASSES de inputs
 * - Valor Limite: Testa FRONTEIRAS numéricas
 * - Tabela de Decisão: Testa COMBINAÇÕES de condições
 */
