'use client';

import { useState, useEffect } from 'react';
import { WeightRecord } from '@/types';
import {
  getWeightRecords,
  addWeightRecord,
  updateWeightRecord,
  deleteWeightRecord,
} from '@/lib/weight';
import { getStorageItem, STORAGE_KEYS } from '@/lib/storage';
import { UserProfile } from '@/types';
import PageTransition from '@/components/ui/PageTransition';
import { CardHeader } from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import WeightForm from '@/components/weight/WeightForm';
import WeightList from '@/components/weight/WeightList';
import WeightChart from '@/components/weight/WeightChart';
import WeightStats from '@/components/weight/WeightStats';
import BodyFatChart from '@/components/weight/BodyFatChart';
import { showToast } from '@/components/ui/Toast';
import { Scale, Plus } from 'lucide-react';

export default function WeightPage() {
  const [records, setRecords] = useState<WeightRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<WeightRecord | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    setRecords(getWeightRecords());
    const savedProfile = getStorageItem<UserProfile>(STORAGE_KEYS.USER_PROFILE);
    if (savedProfile) setProfile(savedProfile);
  }, []);

  const handleAdd = (data: Omit<WeightRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    addWeightRecord(data);
    setRecords(getWeightRecords());
    setIsModalOpen(false);
    showToast('success', '体重を記録しました');
  };

  const handleEdit = (data: Omit<WeightRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingRecord) return;
    updateWeightRecord(editingRecord.id, data);
    setRecords(getWeightRecords());
    setEditingRecord(null);
    showToast('success', '記録を更新しました');
  };

  const handleDelete = (id: string) => {
    if (!confirm('この記録を削除しますか？')) return;
    deleteWeightRecord(id);
    setRecords(getWeightRecords());
    showToast('success', '記録を削除しました');
  };

  const openEdit = (record: WeightRecord) => {
    setEditingRecord(record);
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <CardHeader
          title="体重管理"
          subtitle="毎日の体重を記録してトレンドを確認"
          action={
            <Button onClick={() => setIsModalOpen(true)} size="sm">
              <Plus className="h-4 w-4" />
              記録
            </Button>
          }
        />

        {records.length === 0 ? (
          <EmptyState
            title="体重記録がありません"
            description="最初の体重を記録してみましょう"
            icon={<Scale className="h-8 w-8 text-primary" />}
            action={
              <Button onClick={() => setIsModalOpen(true)}>
                体重を記録する
              </Button>
            }
          />
        ) : (
          <>
            <WeightStats records={records} height={profile?.height} />
            <WeightChart
              records={records}
              goalWeight={profile?.goals?.targetWeight}
            />
            <BodyFatChart records={records} />
            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                記録履歴
              </h3>
              <WeightList
                records={records}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            </div>
          </>
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="体重を記録"
        >
          <WeightForm onSubmit={handleAdd} onCancel={() => setIsModalOpen(false)} />
        </Modal>

        <Modal
          isOpen={!!editingRecord}
          onClose={() => setEditingRecord(null)}
          title="体重を編集"
        >
          {editingRecord && (
            <WeightForm
              onSubmit={handleEdit}
              initialData={editingRecord}
              onCancel={() => setEditingRecord(null)}
            />
          )}
        </Modal>
      </div>
    </PageTransition>
  );
}
