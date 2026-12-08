#-----------------------------------------
#SINTAXE BÁSICA
#-----------------------------------------

#DICIONARIO VAZIO
dicionario = {}

#DICIONARIO COM ITEMS
dicionario = {
    "nome": "Jonathan Vazquez",
    "idade": "18"
}

print(dicionario)

#-------------------------------
#PERCORRER DICIONARIO COM INPUT

alunos = {}
rm = input("Digite o RM: ")
nome = input("Digite o nome: ")
turma = input("Digite o turma: ")

alunos['rm'] = rm
alunos['nome'] = nome
alunos['turma'] = turma
print(alunos)

#CADASTRAR LISTA DE DICIONARIOS
lista =[]
while True:
    rm = input("Digite o RM: ")
    if rm == "":
        break
    nome = input("Digite o nome: ")
    turma = input("Digite o turma: ")
    dicionario = {
        "rm": rm,
        "nome": nome,
        "turma": turma}
    lista.append(dicionario)
    print(lista)
