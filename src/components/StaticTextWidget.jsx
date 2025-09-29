import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Edit3, Save, X } from 'lucide-react';
import { useDashboardStore } from '../store/useDashboardStore';

const StaticTextWidget = ({ widget }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(widget.content);
  const updateWidget = useDashboardStore(state => state.updateWidget);

  const handleSave = () => {
    updateWidget(widget.i, { content: editContent });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditContent(widget.content);
    setIsEditing(false);
  };

  return (
    <Card className="h-full w-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Static Text</CardTitle>
          <div className="flex gap-1">
            {isEditing ? (
              <>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleSave}
                  className="h-6 w-6 p-0"
                >
                  <Save className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCancel}
                  className="h-6 w-6 p-0"
                >
                  <X className="h-3 w-3" />
                </Button>
              </>
            ) : (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsEditing(true)}
                className="h-6 w-6 p-0"
              >
                <Edit3 className="h-3 w-3" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {isEditing ? (
          <Textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="min-h-[100px] resize-none"
            placeholder="Enter your text here..."
          />
        ) : (
          <div className="text-sm text-muted-foreground whitespace-pre-wrap">
            {widget.content}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StaticTextWidget;
