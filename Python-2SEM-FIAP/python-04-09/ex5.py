turma1 = {}
turma2 = {}

quantidade1 = int(input("Quantos alunos na turma 1? "))

for i in range(quantidade1):
    rm = input("Digite o RM: ")
    nome = input("Digite o nome: ")
    turma1[rm] = nome

quantidade2 = int(input("Quantos alunos na turma 2? "))

for i in range(quantidade2):
    rm = input("Digite o RM: ")
    nome = input("Digite o nome: ")
    turma2[rm] = nome

alunos_duas_turmas = set(turma1.keys()) & set(turma2.keys())

print("\nAlunos matriculados nas duas turmas:")

for rm in alunos_duas_turmas:
    print(rm, "-", turma1[rm])