import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { theme, spacing, radius } from '../../theme';
import { useCollectionStore } from '../../store';
import type { CollectionsStackParamList } from '../../navigation';

type Props = NativeStackScreenProps<CollectionsStackParamList, 'CollectionEdit'>;

export default function CollectionEditScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const { collections, addCollection, updateCollection } = useCollectionStore();

  const isEditMode = !!route.params.id;
  const existingCollection = isEditMode
    ? collections.find((c) => c.id === route.params.id)
    : null;

  const [title, setTitle] = React.useState(existingCollection?.title || '');
  const [description, setDescription] = React.useState(
    existingCollection?.description || ''
  );

  React.useEffect(() => {
    navigation.setOptions({
      title: isEditMode ? '编辑文集' : '新建文集',
      headerLeft: () => (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>取消</Text>
        </TouchableOpacity>
      ),
      headerRight: () => (
        <TouchableOpacity onPress={handleSave} disabled={!title.trim()}>
          <Text
            style={[
              styles.saveText,
              !title.trim() && styles.saveTextDisabled,
            ]}
          >
            保存
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, title, isEditMode]);

  const handleSave = () => {
    if (!title.trim()) return;

    if (isEditMode && route.params.id) {
      updateCollection(route.params.id, {
        title: title.trim(),
        description: description.trim() || undefined,
      });
    } else {
      const newCollection = {
        id: `col-${Date.now()}`,
        userId: 'user-1',
        title: title.trim(),
        description: description.trim() || undefined,
        memoirCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      addCollection(newCollection);
    }

    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>文集标题</Text>
          <TextInput
            style={styles.textInput}
            value={title}
            onChangeText={setTitle}
            placeholder="输入文集标题"
            placeholderTextColor={theme.textTertiary}
            maxLength={50}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>文集描述（选填）</Text>
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder="介绍一下这本文集..."
            placeholderTextColor={theme.textTertiary}
            multiline
            textAlignVertical="top"
            maxLength={200}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>封面图（选填）</Text>
          <TouchableOpacity style={styles.coverUpload}>
            <Text style={styles.coverUploadText}>上传封面</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>选择回忆</Text>
          <TouchableOpacity style={styles.selectMemoirs}>
            <Text style={styles.selectMemoirsText}>选择要编入的回忆</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  form: {
    padding: spacing.lg,
  },
  field: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.textSecondary,
    marginBottom: spacing.sm,
  },
  textInput: {
    backgroundColor: theme.card,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: theme.border,
  },
  textArea: {
    backgroundColor: theme.card,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: theme.border,
    minHeight: 100,
  },
  coverUpload: {
    backgroundColor: theme.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: theme.border,
    borderStyle: 'dashed',
    paddingVertical: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverUploadText: {
    fontSize: 15,
    color: theme.primary,
    fontWeight: '500',
  },
  selectMemoirs: {
    backgroundColor: theme.card,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: theme.border,
  },
  selectMemoirsText: {
    fontSize: 15,
    color: theme.textTertiary,
  },
  cancelText: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  saveText: {
    fontSize: 16,
    color: theme.primary,
    fontWeight: '600',
  },
  saveTextDisabled: {
    opacity: 0.4,
  },
});
