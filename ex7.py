def lista_strings(itens: list=[]):
    """Armazena todos os nomes de cada item da lista."""
    for item in itens:
        print(item)

item = input("Digite o nome do item da lista: ")
lista_strings(item)

