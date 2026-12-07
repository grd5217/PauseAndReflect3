import { Text, View, TextInput, Pressable, StyleSheet, ScrollView, Alert } from "react-native";
import { router } from "expo-router";
import {useSessions} from "@/context/SessionContext";
import { Session } from "@/types/Session";
import { useState } from "react";

//allows user to create and save a new session
export default function AddSessionScreen() {
  const {addSession} = useSessions(); //get add session from context
  const [duration, setDuration] = useState('');
  const [practiceLink, setPracticeLink] = useState('');
  const [rating, setRating]= useState(0);
  const [reflection, setReflection] = useState('');
  const [dailyInsight, setDailyInsight] = useState('');
  const [title, setTitle] = useState('')

  //runs when user presses save button
  async function handleSave(){
    if (!title.trim() || !duration.trim() || !practiceLink.trim() || rating === 0 || !reflection.trim() || !dailyInsight.trim() || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      Alert.alert("Missing Information", "Please complete all fields with a valid rating from 1 to 5.")
      return;
    }

    //creates new session with info entered
    const session: Session = {
      id: Date.now().toString(), 
      title, 
      duration: Number(duration), 
      practiceLink, 
      rating, 
      reflection,
      dailyInsight, 
      date: new Date(),
    };

    try { //saves session thru session context
      await addSession(session);
      router.back();
    }
    //displays error if session could not be saved
    catch (error){
      Alert.alert("Error", "Could not save your practice session.");
      console.error("error: ", error)
    }
  }

  //render screen
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>New Practice Session</Text>

      <Text style={styles.label}>Session Title</Text>
      <TextInput
      style={styles.input}
      placeholder="Example: Morning Meditation"
      value={title}
      onChangeText={setTitle}/>

      <Text style={styles.label}>Duration (minutes)</Text>
      <TextInput
      style={styles.input}
      placeholder="Example: 15"
      keyboardType="numeric"
      value={duration}
      onChangeText={setDuration}/>

      <Text style={styles.label}>Practice Link</Text>
      <TextInput
      style={styles.input}
      placeholder="Enter the practice URL"
      value={practiceLink}
      onChangeText={setPracticeLink}
      autoCapitalize="none"
      keyboardType="url"/>

      <Text style={styles.label}>Rating</Text>
      <View style={styles.ratingContainer}>
        {[1,2,3,4,5].map((number) => (
          <Pressable
          key={number}
          onPress={() => setRating(number)}
          style={[styles.ratingButton, rating === number && styles.selectedRating]}>
            <Text style={[styles.ratingText, rating === number && styles.selectedRatingText]}>{number}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Reflection</Text>
      <TextInput
      style={[styles.input, styles.multiLineInput]}
      placeholder="How did the practice make you feel?"
      multiline
      value={reflection}
      onChangeText={setReflection}
      />

      <Text style={styles.label}>Daily Insight</Text>
      <TextInput
      style={[styles.input, styles.multiLineInput]}
      placeholder="What is one takeaway you want to remember?"
      multiline
      value={dailyInsight}
      onChangeText={setDailyInsight}
      />

      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Session</Text>
      </Pressable>

       <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back to Sessions</Text>
        </Pressable>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20, 
    paddingTop: 60, 
    backgroundColor: "white"
  },

  heading: {
    fontSize: 26, 
    fontWeight: 'bold', 
    marginBottom: 25, 
  }, 

  label: {
    fontSize: 16, 
    fontWeight: '600', 
    marginBottom: 8, 
    marginTop: 15,
  }, 

  input: {
    backgroundColor: "white", 
    borderRadius: 10, 
    padding: 14, 
    fontSize: 16
  }, 

  multiLineInput: {
    height: 110, 
    textAlignVertical: "top", 
  }, 
  ratingContainer: {
    flexDirection: "row", 
    gap: 12,
  }, 
  ratingButton:{
    width: 45, 
    height: 45, 
    borderRadius: 10,
    backgroundColor: 'white', 
    alignItems: 'center', 
    justifyContent: 'center', 
  }, 

  selectedRating: {
    backgroundColor: '#557c65',
  },
  ratingText: {
    fontSize: 18,
  },

  selectedRatingText: {
    color: "white", 
    fontWeight: 'bold'
  }, 

  saveButton: {
    backgroundColor: "#557C65",
    padding: 16, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginBottom: 10,
  }, 

  saveButtonText: {
    color: 'white', 
    fontSize: 16, 
    fontWeight: 'bold'
  }, 

  backButton: {
    backgroundColor: "#557c65", 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginTop: 10,
  }, 
  backButtonText: {
    color: "white", 
    fontWeight: 'bold'
  }, 
});
