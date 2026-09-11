arquivo = open('texto.txt', 'r')

soma = 0
for linha in arquivo:
    numero = int(linha)
    soma += numero

arquivo.close()
print(f"soma = {soma}")