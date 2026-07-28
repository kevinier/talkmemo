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
import { useMemoirStore } from '../../store';
import type { HomeStackParamList } from '../../navigation';

type Props = NativeStackScreenProps<HomeStackParamList, 'EditMemoir'>;

const eraOptions = [
  '五十年代', '六十年代', '七十年代', '八十年代',
  '九十年代', '零零年代', '一零年代', '二零年代',
];

export default function EditMemoirScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const { getMemoirById, updateMemoir } = useMemoirStore();

  const memoir = getMemoirById(route.params.id);
  const [title, setTitle] = React.useState(memoir?.title || '');
  const [content, setContent] = React.useState(memoir?.content || '');
  const [memoirDate, setMemoirDate] = React.useState(memoir?.memoirDate || '');
  const [eraTag, setEraTag] = React.useState(memoir?.eraTag || '');
  const [tags, setTags] = React.useState<string[]>(['童年记忆', '家乡']);
  const [tagInput, setTagInput] = React.useState('');

  React.useEffect(() => {
    navigation.setOptions({
      title: '编辑回忆',
      headerLeft: () => (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>取消</Text>
        </TouchableOpacity>
      ),
      headerRight: () => (
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveText}>保存</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, title, content]);

  const handleSave = () => {
    if (memoir) {
      updateMemoir(memoir.id, {
        title,
        content,
        memoirDate,
        eraTag,
      });
    }
    navigation.goBack();
  };

  const handleAddTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  if (!memoir) {
    return (
      <View style={styles.container}>
        <Text>加载中...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>标题</Text>
          <TextInput
            style={styles.textInput}
            value={title}
            onChangeText={setTitle}
            placeholder="回忆标题"
            placeholderTextColor={theme.textTertiary}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>回忆日期</Text>
          <TextInput
            style={styles.textInput}
            value={memoirDate}
            onChangeText={setMemoirDate}
            placeholder="如：1985-06"
            placeholderTextColor={theme.textTertiary}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>时代标签</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.eraScroll}>
            <View style={styles.eraOptions}>
              {eraOptions.map((era) => (
                <TouchableOpacity
                  key={era}
                  style={[
                    styles.eraOption,
                    eraTag === era && styles.eraOptionSelected,
                  ]}
                  onPress={() => setEraTag(era)}
                >
                  <Text
                    style={[
                      styles.eraOptionText,
                      eraTag === era && styles.eraOptionTextSelected,
                    ]}
                  >
                    {era}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>正文</Text>
          <TextInput
            style={styles.textArea}
            value={content}
            onChangeText={setContent}
            placeholder="记录回忆..."
            placeholderTextColor={theme.textTertiary}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>标签</Text>
          <View style={styles.tagList}>
            {tags.map((tag, index) => (
              <View key={index} style={styles.tagChip}>
                <Text style={styles.tagText}>{tag}</Text>
                <TouchableOpacity onPress={() => handleRemoveTag(tag)}>
                  <Text style={styles.tagRemove}>×</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
          <View style={styles.tagInputRow}>
            <TextInput
              style={styles.tagInput}
              value={tagInput}
              onChangeText={setTagInput}
              placeholder="添加标签"
              placeholderTextColor={theme.textTertiary}
              onSubmitEditing={handleAddTag}
            />
            <TouchableOpacity style={styles.addTagButton} onPress={handleAddTag}>
              <Text style={styles.addTagText}>添加</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={{ height: 40 }} />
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
    minHeight: 200,
  },
  eraScroll: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  eraOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  eraOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
  },
  eraOptionSelected: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  eraOptionText: {
    fontSize: 13,
    color: theme.textSecondary,
  },
  eraOptionTextSelected: {
    color: theme.primaryForeground,
    fontWeight: '500',
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: theme.primarySurface,
  },
  tagText: {
    fontSize: 13,
    color: theme.primary,
  },
  tagRemove: {
    fontSize: 16,
    color: theme.primary,
    fontWeight: '500',
  },
  tagInputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tagInput: {
    flex: 1,
    backgroundColor: theme.card,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 14,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: theme.border,
  },
  addTagButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.sm,
    backgroundColor: theme.primary,
    justifyContent: 'center',
  },
  addTagText: {
    fontSize: 14,
    color: theme.primaryForeground,
    fontWeight: '500',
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
});
