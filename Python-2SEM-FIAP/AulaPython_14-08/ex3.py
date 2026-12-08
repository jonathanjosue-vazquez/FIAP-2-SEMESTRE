def maior_menor_valor(*numeros):
    return max(numeros), min(numeros)

numeros = [1,500]
print(maior_menor_valor(*numeros))