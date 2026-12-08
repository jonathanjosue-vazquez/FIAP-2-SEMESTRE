import random
matriz = []
for i in range(5):
    linha = []
    for j in range(5):
        numero = random.randint(1, 5000)
        linha.append(numero)
    matriz.append(linha)

for i in range(5):
    for j in range(5):
        print(f"{matriz[i][j]}")
    print()

menor = matriz[0][0]
for i in range(5):
    for j in range(5):
        if matriz[i][j] < menor:
            menor = matriz[i][j]
print(f"Menor item da Matriz: {menor}")
