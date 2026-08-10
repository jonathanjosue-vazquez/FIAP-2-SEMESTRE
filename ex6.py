def comprar_produto(produto: str = 'Produto desconhecido', quantidade: int = 1):
    return f"Você comprou {quantidade} de {produto}"

produto = input("Digite o nome do produto: ")
quantidade = int(input("Digite a quantidade de produtos: "))

print(comprar_produto(produto, quantidade))