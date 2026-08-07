def calcular_salario():
    """calcula o salário do funcionário"""
    salario_atual = float(input("Digite seu salário atual: "))
    if salario_atual > 2000:
        return  salario_atual* 1.07
    else:
        return salario_atual * 1.15
print(f"Você recebeu um rejuste/aumento de {calcular_salario():.2f}")

