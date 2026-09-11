arquivo = open('arquivo.txt', 'w')
for i in range(10):
    numero = int(input(f'Digite o {i +1 }° numero: '))
    arquivo.write(str(numero) + "/n")

arquivo.close()
print("Números armazenados")