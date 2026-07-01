'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export function useFirestoreUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const usersCollection = collection(db, 'users');
        const snapshot = await getDocs(usersCollection);
        const usersData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setUsers(usersData);
        setError(null);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
}

export function useAnalytics() {
  const { users, loading, error } = useFirestoreUsers();

  const analytics = {
    totalUsers: users.length,
    genderRatio: {},
    bloodGroupDistribution: {},
    ageRanges: {},
    maleCount: 0,
    femaleCount: 0,
  };

  // Process gender data
  users.forEach((user) => {
    const gender = user.gender || 'Unknown';
    analytics.genderRatio[gender] = (analytics.genderRatio[gender] || 0) + 1;

    if (gender === 'Male') analytics.maleCount += 1;
    if (gender === 'Female') analytics.femaleCount += 1;
  });

  // Process blood group data
  users.forEach((user) => {
    const bg = user.bloodGroup || 'Unknown';
    analytics.bloodGroupDistribution[bg] = (analytics.bloodGroupDistribution[bg] || 0) + 1;
  });

  // Process age data into ranges
  const ageRanges = {
    '18-25': 0,
    '26-35': 0,
    '36-45': 0,
    '46-55': 0,
    '56-65': 0,
    '65+': 0,
  };

  users.forEach((user) => {
    const age = parseInt(user.age, 10);
    if (age >= 18 && age <= 25) ageRanges['18-25'] += 1;
    else if (age >= 26 && age <= 35) ageRanges['26-35'] += 1;
    else if (age >= 36 && age <= 45) ageRanges['36-45'] += 1;
    else if (age >= 46 && age <= 55) ageRanges['46-55'] += 1;
    else if (age >= 56 && age <= 65) ageRanges['56-65'] += 1;
    else if (age > 65) ageRanges['65+'] += 1;
  });

  analytics.ageRanges = ageRanges;

  return { analytics, loading, error };
}

export function useFirestoreAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setLoading(true);
        const alertsCollection = collection(db, 'alerts');
        const snapshot = await getDocs(alertsCollection);
        const alertsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setAlerts(alertsData);
        setError(null);
      } catch (err) {
        console.error('Error fetching alerts:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  return { alerts, loading, error };
}
