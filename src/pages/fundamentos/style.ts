import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D47A1',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    marginTop: 10,
    textTransform: 'uppercase',
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFEB3B',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    maxWidth: 400,
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    elevation: 6,
    borderWidth: 3,
    borderColor: '#FBC02D',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#b71c1c',
    marginLeft: 10,
    textTransform: 'uppercase',
  },
  cardText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
    fontWeight: '500',
  }
});