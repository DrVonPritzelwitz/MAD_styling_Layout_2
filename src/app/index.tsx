import { useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const pokemonList = [
	{
		"id": 1,
		"name": "Bulbasaur",
		"type": "Grass/Poison",
		"hp": 45
	},
	{
		"id": 4,
		"name": "Charmander",
		"type": "Fire",
		"hp": 39
	},
	{
		"id": 7,
		"name": "Squirtle",
		"type": "Water",
		"hp": 44
	},
	{
		"id": 25,
		"name": "Pikachu",
		"type": "Electric",
		"hp": 35
	},
	{
		"id": 39,
		"name": "Jigglypuff",
		"type": "Normal/Fairy",
		"hp": 115
	},
	{
		"id": 54,
		"name": "Psyduck",
		"type": "Water",
		"hp": 50
	},
	{
		"id": 94,
		"name": "Gengar",
		"type": "Ghost/Poison",
		"hp": 60
	},
	{
		"id": 133,
		"name": "Eevee",
		"type": "Normal",
		"hp": 55
	},
	{
		"id": 143,
		"name": "Snorlax",
		"type": "Normal",
		"hp": 160
	},
	{
		"id": 150,
		"name": "Mewtwo",
		"type": "Psychic",
		"hp": 106
	},
	{
		"id": 52,
		"name": "Meowth",
		"type": "Normal",
		"hp": 40
	},
	{
		"id": 58,
		"name": "Growlithe",
		"type": "Fire",
		"hp": 55
	},
	{
		"id": 63,
		"name": "Abra",
		"type": "Psychic",
		"hp": 25
	},
	{
		"id": 66,
		"name": "Machop",
		"type": "Fighting",
		"hp": 70
	},
	{
		"id": 74,
		"name": "Geodude",
		"type": "Rock/Ground",
		"hp": 40
	},
	{
		"id": 81,
		"name": "Magnemite",
		"type": "Electric/Steel",
		"hp": 25
	},
	{
		"id": 92,
		"name": "Gastly",
		"type": "Ghost/Poison",
		"hp": 30
	},
	{
		"id": 104,
		"name": "Cubone",
		"type": "Ground",
		"hp": 50
	},
	{
		"id": 111,
		"name": "Rhyhorn",
		"type": "Ground/Rock",
		"hp": 80
	},
	{
		"id": 120,
		"name": "Staryu",
		"type": "Water",
		"hp": 30
	},
	{
		"id": 129,
		"name": "Magikarp",
		"type": "Water",
		"hp": 20
	}
]


export default function Index() {
	const [showModal, setShowModal] = useState(false);
	const [selectedPokemonId, setSelectedPokemon] = useState(0);
	
	return (
		<SafeAreaView style={styles.container}>

			<View style={styles.headerContainer}>
				<Text style={styles.headerText}>Ik kies jou!</Text>
			</View>

			<View style={styles.listContainer}>
				<FlatList
					data={pokemonList}
					renderItem={({ item }) => {
						return (
							<Pressable style={styles.listItemContainer} onPress={() => { setShowModal(true); setSelectedPokemon(item.id) }}>
								<Text style={styles.listItemText}>{item.name}</Text>
							</Pressable>
						)
					}}
				>
				</FlatList>
			</View>

			<Modal visible={showModal}>

				<View style={styles.modalContainer}>

					<View style={styles.modalHeader}>
						<Text style={styles.modalHeaderText}>{pokemonList.find(p => p.id == selectedPokemonId)?.name}</Text>
					</View>

					<View style={styles.statsContainer}>
						<Text>HP: </Text>
						<Text>{pokemonList.find(p => p.id == selectedPokemonId)?.hp}</Text>
					</View>

					<View style={styles.statsContainer}>
						<Text>Type: </Text>
						<Text>{pokemonList.find(p => p.id == selectedPokemonId)?.type}</Text>
					</View>

					<View style={styles.modalBtnContainer}>
						<Pressable style={styles.modalBtn} onPress={() => setShowModal(false)}>
							<Text style={styles.modalBtnTxt}>Close</Text>
						</Pressable>
					</View>

				</View>
			</Modal>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: 'black'
	},
	headerContainer: {
		backgroundColor: 'darkred',
		padding: 14,
		alignItems: 'center'
	},
	headerText: {
		color: 'white',
		fontSize: 20
	},
	listContainer: {
		flex: 1,
		backgroundColor: 'white',
		margin: 7,
	},
	listItemContainer: {
		margin: 3,
		padding: 14,
		borderBottomColor: 'grey',
		borderBottomWidth: 2,
	},
	listItemText: {
		fontSize: 18
	},
	modalContainer: {
		flex: 1,
		padding: 14,
		backgroundColor: 'white'
	},
	modalHeader: {
		padding: 14,
		borderRadius: 5,
		marginBottom: 10,
		backgroundColor: 'darkgreen'
	},
	modalHeaderText: {
		color: 'white',
		fontSize: 20
	},
	statsContainer: {
		flexDirection: 'row',
		margin: 3
	},
	modalBtnContainer: {
		flex: 1,
		justifyContent: 'flex-end',
		alignItems: 'flex-end'
	},
	modalBtn: {
		padding: 18,
		borderRadius: 5,
		backgroundColor: 'darkgreen'
	},
	modalBtnTxt: {
		color: 'white'
	}
});
