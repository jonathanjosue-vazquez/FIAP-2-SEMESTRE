def mostrar_informacoes(nome: str, idade: int, cidade: str):
 print(f"Nome: {nome}")
 print(f"Idade: {idade}")
 print(f"Cidade: {cidade}")

nome = input("Digite seu nome: ")
idade = int(input("Digite sua idade: "))
cidade = input("Digite sua cidade: ")

print(mostrar_informacoes(nome, idade, cidade))