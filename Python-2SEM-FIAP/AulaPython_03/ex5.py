def concatenar_strings(string1, string2: str = 'Separador'):
    return string1 + string2

string1 = input("Digite o nome da primeira string: ")
string2 = input("Digite o nome da segunda string: ")

print(concatenar_strings(string1, string2))