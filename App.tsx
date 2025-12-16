import { useState, useCallback } from "react";
import { 
  View, 
  FlatList, 
  StyleSheet, 
  ActivityIndicator, 
  Text 
} from "react-native";
import SearchBar from "./src/components/SearchBar";
import GameItem from "./src/components/GameItem";
import { searchGames } from "./src/api/bggApi";
import { Game } from "./src/types/Game";

export default function App() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState<string | null>(null); 
  
  const handleSearch = useCallback(async (query: string) => {
    if (!query) {
      setGames([]);
      setError(null);
      return;
    }

    setLoading(true); 
    setError(null); 
    setGames([]); 

    try {
      const results = await searchGames(query);
      setGames(results);
      if (results.length === 0) {
        setError("Ei tuloksia hakusanalla: " + query);
      }
    } catch (err) {
      setError("Haku epäonnistui BGG API:ssa. Kokeile myöhemmin uudelleen.");
    } finally {
      setLoading(false); 
    }
  }, []);

  return (
    <View style={styles.container}>
      <SearchBar onSearch={handleSearch} />
      
      {loading && (
        <View style={styles.feedbackContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text style={styles.loadingText}>Haetaan pelejä BGG:ltä (saattaa kestää hetken)...</Text>
        </View>
      )}

      {error && !loading && (
        <View style={styles.feedbackContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {!loading && !error && games.length > 0 && (
        <FlatList
          data={games}
          keyExtractor={(item) => String(item.id)} 
          renderItem={({ item }) => <GameItem game={item} />}
        />
      )}
      
      {!loading && !error && games.length === 0 && (
          <View style={styles.feedbackContainer}>
              <Text style={styles.emptyText}>Aloita haku yllä olevasta kentästä.</Text>
          </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  feedbackContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#0000ff',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },
  emptyText: {
      fontSize: 16,
      color: '#888',
      textAlign: 'center',
  }
});