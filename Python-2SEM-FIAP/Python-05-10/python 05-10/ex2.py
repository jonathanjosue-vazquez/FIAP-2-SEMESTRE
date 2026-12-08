matriz = []
for i in range(4):
    linha = []
    for j in range(4):
        numero = int(input(f"Digite o número [{i}][{j}]: "))
        linha.append(numero)

    matriz.append(linha)

    print("\n Matriz:")
    for linha in matriz:
        print(linha)

    transposta = []
    for i in range(4):
        linha = []
        for j in range(4):
            linha.append(matriz[i][j])
        transposta.append(linha)

    print("\n Matriz:")
    for linha in matriz:
        print(linha)

