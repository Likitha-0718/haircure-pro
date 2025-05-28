import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
} from 'react-native';

const hairProblems = [
  'Hair fall',
  'Dandruff',
  'Dry scalp',
  'Oily hair',
  'Hair breakage',
  'Hair thinning',
  'Split ends',
];

export default function SearchScreen({ route }) {
  const { userHairType = 'Normal' } = route.params || {};

  const [query, setQuery] = useState('');
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState('');

  // Custom solutions based on hair type
  const solutions = {
    'Hair fall': {
      Dry: {
        home: 'Apply coconut oil and aloe vera gel.',
        ayurveda: 'Use Bhringraj oil regularly.',
        cosmetics: "Try L'Oréal Anti-Hair Fall Shampoo for dry hair.",
      },
      Oily: {
        home: 'Use lemon juice with water on scalp.',
        ayurveda: 'Use neem oil before washing.',
        cosmetics: "Use oil control shampoo like Himalaya Anti-Hair Fall.",
      },
      Normal: {
        home: 'Apply onion juice twice a week.',
        ayurveda: 'Use Bhringraj oil regularly.',
        cosmetics: "Try L'Oréal Anti-Hair Fall Shampoo.",
      },
    },
    Dandruff: {
      Dry: {
        home: 'Use yogurt and honey mask.',
        ayurveda: 'Use neem and tulsi oil blend.',
        cosmetics: 'Use Head & Shoulders Dry Scalp Shampoo.',
      },
      Oily: {
        home: 'Use lemon and curd as a hair mask.',
        ayurveda: 'Use neem oil before washing.',
        cosmetics: 'Use Head & Shoulders anti-dandruff shampoo.',
      },
      Normal: {
        home: 'Use lemon and curd as a hair mask.',
        ayurveda: 'Use neem oil before washing.',
        cosmetics: 'Use Head & Shoulders anti-dandruff shampoo.',
      },
    },
    // Add more problems and solutions as needed
  };

  const handleSearch = (text) => {
    setQuery(text);
    if (text.length > 0) {
      const results = hairProblems.filter((problem) =>
        problem.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredProblems(results);
    } else {
      setFilteredProblems([]);
    }
  };

  const openModal = (problem) => {
    setSelectedProblem(problem);
    setSelectedSolution('');
    setModalVisible(true);
  };

  const showSolution = (type) => {
    const solution =
      solutions[selectedProblem]?.[userHairType]?.[type] ||
      'No solution available for your hair type';
    setSelectedSolution(solution);
  };

  return (
    <View style={styles.container}>
      <Text style={{ marginBottom: 8 }}>
        Showing remedies for hair type:{' '}
        <Text style={{ fontWeight: 'bold' }}>{userHairType}</Text>
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search hair problems..."
        value={query}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredProblems}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.resultItem} onPress={() => openModal(item)}>
            <Text style={styles.resultText}>{item}</Text>
          </TouchableOpacity>
        )}
      />
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Choose a solution type for {selectedProblem}
            </Text>
            <TouchableOpacity style={styles.optionButton} onPress={() => showSolution('home')}>
              <Text style={styles.optionText}>🏡 Home Remedies</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.optionButton}
              onPress={() => showSolution('ayurveda')}
            >
              <Text style={styles.optionText}>🌿 Homeopathy / Ayurveda</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.optionButton}
              onPress={() => showSolution('cosmetics')}
            >
              <Text style={styles.optionText}>💄 Cosmetics</Text>
            </TouchableOpacity>
            {selectedSolution !== '' && (
              <Text style={styles.solutionText}>{selectedSolution}</Text>
            )}
            <TouchableOpacity
              onPress={() => {
                setModalVisible(false);
                setSelectedSolution('');
              }}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  searchInput: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  resultItem: {
    padding: 15,
    backgroundColor: '#e9e9e9',
    marginBottom: 8,
    borderRadius: 8,
  },
  resultText: { fontSize: 16 },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  optionButton: {
    backgroundColor: '#6200EE',
    padding: 12,
    marginVertical: 6,
    width: '100%',
    borderRadius: 8,
  },
  optionText: { color: '#fff', textAlign: 'center', fontSize: 16 },
  solutionText: {
    marginTop: 20,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  closeText: {
    marginTop: 20,
    fontSize: 16,
    color: '#6200EE',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
