// Função de cálculo de desconto - aplicar Tabela de Decisão
export interface DiscountRequest {
    isPremium: boolean;
    packageSize: number;
    isFirstPurchase: boolean;
    hasReferralCode: boolean;
}

export interface DiscountResult {
    discountPercent: number;
    discountType: string;
    finalPrice: number;
}

/**
 * REGRAS DE NEGÓCIO (baseadas no Vrumi):
 * 
 * CONDIÇÕES:
 * C1: Cliente Premium? (S/N)
 * C2: Pacote >= 10 aulas? (S/N)
 * C3: Primeira compra? (S/N)
 * C4: Tem código de indicação? (S/N)
 * 
 * AÇÕES:
 * A1: Desconto Base
 * A2: Desconto Premium (10%)
 * A3: Desconto Pacote Grande (15%)
 * A4: Bônus Primeira Compra (5%)
 * A5: Bônus Indicação (10%)
 * 
 * REGRAS:
 * - Descontos se acumulam
 * - Máximo de 40% de desconto total
 * - Premium + Pacote Grande = 25%
 * - Primeira Compra + Indicação = combo especial
 */

const BASE_PRICE_PER_CLASS = 100;

export function calculateDiscount(
    request: DiscountRequest,
    basePrice: number = BASE_PRICE_PER_CLASS
): DiscountResult {
    let totalDiscount = 0;
    const discountTypes: string[] = [];

    // Regra 1: Cliente Premium
    if (request.isPremium) {
        totalDiscount += 10;
        discountTypes.push('Premium');
    }

    // Regra 2: Pacote Grande (10+ aulas)
    if (request.packageSize >= 10) {
        totalDiscount += 15;
        discountTypes.push('Pacote Grande');
    }

    // Regra 3: Primeira Compra
    if (request.isFirstPurchase) {
        totalDiscount += 5;
        discountTypes.push('Primeira Compra');
    }

    // Regra 4: Código de Indicação
    if (request.hasReferralCode) {
        totalDiscount += 10;
        discountTypes.push('Indicação');
    }

    // Limite máximo de 40%
    if (totalDiscount > 40) {
        totalDiscount = 40;
    }

    const finalPrice = basePrice * request.packageSize * (1 - totalDiscount / 100);

    return {
        discountPercent: totalDiscount,
        discountType: discountTypes.join(' + ') || 'Sem desconto',
        finalPrice: Math.round(finalPrice * 100) / 100,
    };
}
