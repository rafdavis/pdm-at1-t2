import React from "react";
import { View, Text,FlatList, Image, TouchableOpacity, StyleSheet, ListRenderItem, } from "react-native";

type Pizza = {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem: string;
};

export default function App() {
  const pizzas: Pizza[] = [
    {
      id: "1",
      nome: "Margherita",
      descricao: "Molho de tomate, mussarela, manjericão fresco",
      preco: 32.9,
      imagem: "https://laticiniosbomdestino.com.br/2016/wp-content/uploads/2023/03/pizza-marguerita-com-mozzarella-de-bufala-bom-destino-scaled.jpg",
    },
    {
      id: "2",
      nome: "Calabresa",
      descricao: "Calabresa fatiada, cebola, azeitonas",
      preco: 38.5,
      imagem: "https://swiftbr.vteximg.com.br/arquivos/ids/208740-636-636/618283-pizza-artesanal-calabresa_inn.jpg?v=638870725352100000",
    },
    {
      id: "3",
      nome: "Quatro Queijos",
      descricao: "Mussarela, gorgonzola, parmesão e catupiry",
      preco: 45.0,
      imagem: "https://revistamenu.com.br/wp-content/uploads/sites/24/2024/04/pizza-4-queijos-borda-lenha-divulgacao-easy-resizecom-1-1.jpg",
    },
    {
      id: "4",
      nome: "Frango com Catupiry",
      descricao: "Frango desfiado, catupiry, milho e orégano",
      preco: 42.9,
      imagem: "https://media-cdn.tripadvisor.com/media/photo-s/11/eb/36/f1/brazilian-pizza-frango.jpg",
    },
    {
      id: "5",
      nome: "Portuguesa",
      descricao: "Presunto, ovo, palmito, azeitonas e ervilha",
      preco: 44.0,
      imagem: "https://www.cardapio.donnagulla.com.br/wp-content/uploads/2023/02/portuguesa.png",
    },
    {
      id: "6",
      nome: "Pepperoni",
      descricao: "Pepperoni crocante e muito queijo",
      preco: 48.0,
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSgWyKvlt9WraUYMbu4fXjtIsfuGCmnouazQ&s",
    },
    {
      id: "7",
      nome: "Napolitana",
      descricao: "Tomate, mussarela, parmesão e orégano",
      preco: 37.5,
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxZzKpjMNneZUj1D_IZS8PU9k8rB31NSko-g&s",
    },
    {
      id: "8",
      nome: "Filé com Cheddar",
      descricao: "Filé mignon, cheddar e cebola caramelizada",
      preco: 54.9,
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4wvCyQMMlutYXZuN7P-LC62w0hli0kWH2UA&s",
    },
    {
      id: "9",
      nome: "Vegetariana",
      descricao: "Tomate, rúcula, cebola, milho e pimentão",
      preco: 39.7,
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEKXq-ZIPg4KyMaOzBvjeI9eqb8oQYtGMwCg&s",
    },
    {
      id: "10",
      nome: "Chocolate",
      descricao: "Chocolate ao leite com granulado e morangos",
      preco: 29.9,
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeXnXfliNj3OJz8wkrdUBpIu7zfPs5F8YWYg&s",
    },
  ];

  const renderItem: ListRenderItem<Pizza> = ({ item }) => {
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.imagem }} style={styles.image} />
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>
        <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>

        <TouchableOpacity style={styles.botao}>
          <Text style={styles.botaoTexto}>Adicionar Item</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pizzaria Bella Massa</Text>

      <FlatList
        data={pizzas}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 160,
    borderRadius: 10,
  },
  nome: {
    fontSize: 20,
    marginTop: 10,
    fontWeight: "bold",
  },
  descricao: {
    fontSize: 14,
    color: "#555",
    marginVertical: 5,
  },
  preco: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 5,
  },
  botao: {
    backgroundColor: "#e63946",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
