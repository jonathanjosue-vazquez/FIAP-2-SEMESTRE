def soma_divisores(numero):
    """soma todos os divisores do número"""
    soma = 0
    for i in range(1, numero + 1):
        if numero % i == 0:
            soma += i
    return soma