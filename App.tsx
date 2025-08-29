import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Image, Button } from 'react-native';

interface WorkoutData {
  [day: string]: string[];
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#9deaf3ff',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#060000ff',
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  daysScroll: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  dayColumn: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  dayText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
    textAlign: 'center',
  },
  exerciseText: {
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 20,
    width: '50%',
  },
});

export default function WorkoutApp() {
  const workoutData: WorkoutData = {
    Monday: ['Push-ups', 'Squats', 'Lunges'],
    Tuesday: ['Pull-ups', 'Deadlifts', 'Planks'],
    Wednesday: ['Burpees', 'Mountain Climbers', 'Jumping Jacks'],
    Thursday: ['Bench Press', 'Leg Press', 'Shoulder Press'],
    Friday: ['Bicep Curls', 'Tricep Dips', 'Stretching'],
  };

  const [showWorkouts, setShowWorkouts] = useState(true);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Workout App!</Text>

      <Image
        source={{ uri: 'https://opengeekslab.com/wp-content/uploads/2020/01/Key-Issues-to-Consider-While-Functional-Fitness-App-Development.png' }}
        style={styles.image}
      />

      {showWorkouts && (
        <View style={styles.daysScroll}>
          {Object.entries(workoutData).map(([day, exercises]) => (
            <View style={styles.dayColumn} key={day}>
              <Text style={styles.dayText}>{day}</Text>
              {exercises.map((exercise, index) => (
                <Text style={styles.exerciseText} key={index}>{exercise}</Text>
              ))}
            </View>
          ))}
        </View>
      )}

      <View style={styles.buttonContainer}>
        <Button title="Clear Workouts" onPress={() => setShowWorkouts(false)} />
      </View>
    </ScrollView>
  );
}
