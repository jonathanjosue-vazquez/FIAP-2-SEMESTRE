import random

matriz = []

for i in range(5):
    linha = []

    for j in range(5):
        numero = random.randint(1, 25)

        while numero in linha or any(numero in l for l in matriz):
            numero = random.randint(1, 25)

        linha.append(numero)

    matriz.append(linha)

for linha in matriz:
    print(linha)