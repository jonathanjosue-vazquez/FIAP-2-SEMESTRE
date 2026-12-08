lista = []

def cadastrar(lista, nome):
    """cadastra o nome de um usuário na lista"""
    lista.append(nome)
    confirmar()

def confirmar():
        print("Nome cadastrado com sucesso")

def somar_numeros(a, b):
    """

    :param a: primeiro número
    :param b: segundo número
    :return: soma dos números
    """
    soma = a + b
    return soma


nome = input("Digite o nome do cadastro: ")
cadastrar(lista, nome)

x =  int(input("Digite o primeiro valor: "))
y = int(input("Digite o segundo valor: "))
resultado = (somar_numeros(x,y))
print(resultado)