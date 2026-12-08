def media(nome, notas):
    return sum(notas) / len(notas)

nome = input("Digite seu nome: ")
quantidade = int(input("Digite a quantidade de notas: "))

notas = []
for i in range(quantidade):
    nota = float(input(f"Digite a nota {i+1}: "))
    notas.append(nota)

resultado = media(nome, notas)
print(f"NOME: {nome}")
print(f"MÉDIA: {resultado:.2f}")