import { Text, View, FlatList, Pressable, StyleSheet, ScrollView, Linking, Alert} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import {useSessions} from "@/context/SessionContext";


//displays all info about one selected session
export default function SessionDetailScreen() {
  //get the id 
  const {id} = useLocalSearchParams<{id: string}>();
  //gets saved sessions, loading status, and delete function
  const {sessions, loading, deleteSession} = useSessions();

  //displays a loading message
  if (loading) {
    return <Text>Loading session...</Text>
  }

  //if no matching session is found, display error message
  const session = sessions.find((item) => item.id === id);
  if (!session){
    return (
      <View style={styles.container}>
        <Text>Session not found.</Text>
        <Pressable onPress={() => router.back()}>
          <Text>Go Back</Text>
        </Pressable>
      </View>
    )
  }

  const sessionID = session.id;

  //asks the user to confirm before deleting session
  function confirmDelete() {
    Alert.alert("Delete session", "Are you sure you want to delete this session?", 
      [
        {text: "Cancel", style: "cancel"}, 
        {text: 'Delete', style:'destructive', onPress: async () => {
          try {
            await deleteSession(sessionID);
            router.back();
          }
          catch {
            Alert.alert("Error", "Could not delete this session.")
          }
        }}
      ]
    )
  }

  //render screen
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>{session.title}</Text>

      <Text style={styles.date}>{session.date.toLocaleDateString()}</Text>

      <Text style={styles.label}>Duration</Text>
      <Text style={styles.value}>{session.duration} minutes</Text>

      <Text style={styles.label}>Rating</Text>
      <Text style={styles.value}>{session.rating}</Text>

      <Text style={styles.label}>Practice Link</Text>
      <Pressable 
      onPress={() => {
        const url = session.practiceLink.startsWith('http') 
        ? session.practiceLink
        : `https://${session.practiceLink}`;

        Linking.openURL(url)
      }}
      >
        <Text style={styles.link}>{session.practiceLink}</Text>
      </Pressable>

      <Text style={styles.label}>Reflection</Text>
      <Text style={styles.value}>{session.reflection}</Text>

      <Text style={styles.label}>Daily Insight</Text>
      <Text style={styles.insight}>{session.dailyInsight}</Text>

      <Pressable
      style={styles.deleteButton}
      onPress={confirmDelete}>
        <Text style={styles.deleteButtonText}>Delete Session</Text>
      </Pressable>

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back to Sessions</Text>
      </Pressable>
    </ScrollView>
  )
  
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20, 
    paddingTop: 60, 
    backgroundColor: "white"
  },

  heading: {
    fontSize: 26, 
    fontWeight: 'bold', 
    marginBottom: 8, 
  }, 

  date: {
    color: "#777",
    marginBottom: 25,
  }, 

  label: {
    fontSize:  16, 
    fontWeight: "600", 
    marginTop: 20, 
    marginBottom: 8,
  }, 

  value: {
    fontSize: 16, 
  }, 
  link: {
    color: "#557c65",
  }, 
  insight:{
    fontSize: 16, 
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10, 
    lineHeight: 24,
  }, 
  backButton: {
    backgroundColor: "#557c65", 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginTop: 35,
  }, 
  backButtonText: {
    color: "white", 
    fontWeight: 'bold'
  }, 
  deleteButton: {
    backgroundColor: 'red', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginTop: 20,
  }, 
  deleteButtonText: {
    color: 'white', 
    fontWeight: 'bold'
  }
});
