lista = []
while True:
    nome_produto = input("Digite o nome do produto: ")
    if nome_produto == "":
        break
    preco = int(input("Digite o valor do produto: "))
    produto = {"nome": nome_produto, "valor": preco}
    lista.append(produto)
for produto in lista:
    if produto["valor"] >50:
       print(f"produto {produto['nome']} = valor {produto['valor']}")