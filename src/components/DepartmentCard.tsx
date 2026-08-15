// src/components/DepartmentCard.tsx
import type { Department } from '../types';

interface DepartmentCardProps {
  department: Department;
  onEdit?: (department: Department) => void;
  onDelete?: (id: number) => void;
}

const statusColors: Record<string, string> = {
  active: "#dcfce7",
  inactive: "#fee2e2",
};

const statusLabels: Record<string, string> = {
  active: "Activo",
  inactive: "Inactivo",
};

function DepartmentCard({ department, onEdit, onDelete }: DepartmentCardProps) {
  const { nombre, encargado, cantidadEmpleados, presupuesto, ubicacion, estado } = department;

  return (
    <div
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '16px',
        maxWidth: '300px',
        width: '100%',
        background: 'white',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '16px', color: '#1e293b' }}>{nombre}</h3>
          <p style={{ margin: '2px 0 0', fontSize: '14px', color: '#64748b' }}>{encargado}</p>
        </div>
        <span style={{
          background: statusColors[estado],
          padding: '2px 8px', borderRadius: '12px', fontSize: '12px'
        }}>
          {statusLabels[estado]}
        </span>
      </div>

      <div style={{ marginTop: '12px', fontSize: '14px', color: '#475569', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span>👥 {cantidadEmpleados} empleados</span>
        <span>💰 Q{presupuesto.toLocaleString()}</span>
        <span>📍 {ubicacion}</span>
      </div>

      {(onEdit || onDelete) && (
        <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
          {onEdit && (
            <button
              onClick={() => onEdit(department)}
              style={{
                flex: 1, padding: '6px 12px', background: '#e0e7ff', color: '#3730a3',
                border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px'
              }}
            >
              Editar
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(department.id)}
              style={{
                flex: 1, padding: '6px 12px', background: '#fee2e2', color: '#dc2626',
                border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px'
              }}
            >
              Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default DepartmentCard;