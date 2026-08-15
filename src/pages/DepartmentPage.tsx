// src/pages/DepartmentPage.tsx
import { useState, useEffect, useCallback } from 'react';
import type { Department, DepartmentStatus } from '../types';
import { mockDepartments } from '../utils/mockDepartments';
import DepartmentCard from '../components/DepartmentCard';
import StatsBadge from '../components/StatsBadge';
import FormField from '../components/FormField';

function DepartmentPage() {
  // Estado de la lista completa (simulando datos del servidor)
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Estado de los filtros
  const [search, setSearch] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<DepartmentStatus | ''>('');

  // Estado del formulario (crear / editar)
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newNombre, setNewNombre] = useState<string>('');
  const [newEncargado, setNewEncargado] = useState<string>('');
  const [newCantidadEmpleados, setNewCantidadEmpleados] = useState<string>('');
  const [newPresupuesto, setNewPresupuesto] = useState<string>('');
  const [newUbicacion, setNewUbicacion] = useState<string>('');
  const [newEstado, setNewEstado] = useState<DepartmentStatus>('active');

  // Simular carga de datos (en clases siguientes conectaremos la API real)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDepartments(mockDepartments);
      setLoading(false);
    }, 800); // Simula latencia de red

    return () => clearTimeout(timer); // Cleanup: cancelar si el componente se desmonta
  }, []);

  // Filtrar departamentos según los criterios activos
  const filteredDepartments = departments.filter(dept => {
    const matchesSearch = dept.nombre.toLowerCase().includes(search.toLowerCase()) ||
                          dept.encargado.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = !selectedStatus || dept.estado === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Estadísticas generales (sobre el total de departamentos, no sobre el filtro activo)
  const totalDepartments = departments.length;
  const activeDepartments = departments.filter(dept => dept.estado === 'active').length;
  const inactiveDepartments = departments.filter(dept => dept.estado === 'inactive').length;
  const totalEmployeesInDepartments = departments.reduce((sum, dept) => sum + dept.cantidadEmpleados, 0);

  // Limpiar el formulario y salir del modo edición
  const resetForm = useCallback(() => {
    setNewNombre('');
    setNewEncargado('');
    setNewCantidadEmpleados('');
    setNewPresupuesto('');
    setNewUbicacion('');
    setNewEstado('active');
    setEditingId(null);
    setShowForm(false);
  }, []);

  // Handler para abrir el formulario en modo edición
  const handleEditDepartment = useCallback((department: Department) => {
    setEditingId(department.id);
    setNewNombre(department.nombre);
    setNewEncargado(department.encargado);
    setNewCantidadEmpleados(String(department.cantidadEmpleados));
    setNewPresupuesto(String(department.presupuesto));
    setNewUbicacion(department.ubicacion);
    setNewEstado(department.estado);
    setShowForm(true);
  }, []);

  // Handler para eliminar (con confirmación)
  const handleDeleteDepartment = useCallback((id: number) => {
    if (!confirm('¿Estás seguro de eliminar este departamento?')) return;
    setDepartments(prev => prev.filter(dept => dept.id !== id));
  }, []);

  // Handler para crear o actualizar (según si editingId está seteado)
  const handleSaveDepartment = useCallback(() => {
    if (!newNombre.trim() || !newEncargado.trim() || !newUbicacion.trim()) return;

    if (editingId !== null) {
      // Actualizar departamento existente
      setDepartments(prev => prev.map(dept =>
        dept.id === editingId
          ? {
              ...dept,
              nombre: newNombre.trim(),
              encargado: newEncargado.trim(),
              cantidadEmpleados: Number(newCantidadEmpleados) || 0,
              presupuesto: Number(newPresupuesto) || 0,
              ubicacion: newUbicacion.trim(),
              estado: newEstado,
            }
          : dept
      ));
    } else {
      // Crear nuevo departamento
      const newDepartment: Department = {
        id: Date.now(), // ID temporal
        nombre: newNombre.trim(),
        encargado: newEncargado.trim(),
        cantidadEmpleados: Number(newCantidadEmpleados) || 0,
        presupuesto: Number(newPresupuesto) || 0,
        ubicacion: newUbicacion.trim(),
        estado: newEstado,
      };
      setDepartments(prev => [...prev, newDepartment]);
    }

    resetForm();
  }, [newNombre, newEncargado, newCantidadEmpleados, newPresupuesto, newUbicacion, newEstado, editingId, resetForm]);

  const statuses: DepartmentStatus[] = ['active', 'inactive'];
  const statusLabels: Record<DepartmentStatus, string> = {
    active: 'Activo',
    inactive: 'Inactivo',
  };
  const formFieldStyle = {
    padding: '8px 12px', border: '1px solid #cbd5e1',
    borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white', width: '100%',
    boxSizing: 'border-box' as const,
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Encabezado */}
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, color: '#1e293b' }}>Gestión de Departamentos</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>
            {filteredDepartments.length} de {departments.length} departamentos
          </p>
        </div>
        <button
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
          style={{
            padding: '8px 16px', background: '#1e40af', color: 'white',
            border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px'
          }}
        >
          + Agregar departamento
        </button>
      </div>

      {/* Estadísticas */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <StatsBadge label="Total de departamentos" value={totalDepartments} color="#2563eb" />
        <StatsBadge label="Departamentos activos" value={activeDepartments} color="#16a34a" />
        <StatsBadge label="Departamentos inactivos" value={inactiveDepartments} color="#d44444" />
        <StatsBadge label="Total de empleados" value={totalEmployeesInDepartments} color="#ca8a04" />
      </div>

      {/* Formulario de creación / edición */}
      {showForm && (
        <div style={{
          padding: '16px', marginBottom: '24px',
          background: 'white', borderRadius: '8px', border: '1px solid #bfdbfe'
        }}>
          <p style={{ margin: '0 0 12px', fontWeight: 600, color: '#1e293b' }}>
            {editingId !== null ? 'Editar departamento' : 'Nuevo departamento'}
          </p>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '12px', marginBottom: '16px'
          }}>
            <FormField label="Nombre *">
              <input
                type="text"
                value={newNombre}
                onChange={(e) => setNewNombre(e.target.value)}
                placeholder="Ej. Tecnología"
                autoFocus
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Encargado *">
              <input
                type="text"
                value={newEncargado}
                onChange={(e) => setNewEncargado(e.target.value)}
                placeholder="Ej. Ana García"
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Cantidad de empleados">
              <input
                type="number"
                min="0"
                value={newCantidadEmpleados}
                onChange={(e) => setNewCantidadEmpleados(e.target.value)}
                placeholder="Ej. 10"
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Presupuesto (Q)">
              <input
                type="number"
                min="0"
                value={newPresupuesto}
                onChange={(e) => setNewPresupuesto(e.target.value)}
                placeholder="Ej. 150000"
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Ubicación *">
              <input
                type="text"
                value={newUbicacion}
                onChange={(e) => setNewUbicacion(e.target.value)}
                placeholder="Ej. Piso 2, Edificio A"
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Estado *">
              <select
                value={newEstado}
                onChange={(e) => setNewEstado(e.target.value as DepartmentStatus)}
                style={formFieldStyle}
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{statusLabels[status]}</option>
                ))}
              </select>
            </FormField>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={handleSaveDepartment} style={{
              padding: '8px 16px', background: '#16a34a', color: 'white',
              border: 'none', borderRadius: '6px', cursor: 'pointer'
            }}>
              Guardar
            </button>
            <button onClick={resetForm} style={{
              padding: '8px 16px', background: '#e2e8f0', color: '#475569',
              border: 'none', borderRadius: '6px', cursor: 'pointer'
            }}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Barra de filtros */}
      <div style={{
        display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end',
        marginBottom: '24px', padding: '16px',
        background: 'white', borderRadius: '8px',
        border: '1px solid #e2e8f0'
      }}>
        {/* Búsqueda por texto */}
        <FormField label="Buscar" style={{ flex: '1', minWidth: '220px' }}>
          <input
            type="text"
            placeholder="Buscar por nombre o encargado..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: '8px 12px', border: '1px solid #cbd5e1',
              borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white'
            }}
          />
        </FormField>

        {/* Filtro por estado */}
        <FormField label="Estado" style={{ minWidth: '160px' }}>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as DepartmentStatus | '')}
            style={{
              padding: '8px 12px', border: '1px solid #cbd5e1',
              borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white'
            }}
          >
            <option value="">Todos los estados</option>
            {statuses.map(status => (
              <option key={status} value={status}>{statusLabels[status]}</option>
            ))}
          </select>
        </FormField>

        {/* Botón limpiar filtros */}
        {(search || selectedStatus) && (
          <button
            onClick={() => { setSearch(''); setSelectedStatus(''); }}
            style={{
              padding: '8px 12px', background: '#fee2e2', color: '#dc2626',
              border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px'
            }}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Estado de carga */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          <p>Cargando departamentos...</p>
        </div>
      )}

      {/* Sin resultados */}
      {!loading && filteredDepartments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          <p>No se encontraron departamentos con los filtros aplicados.</p>
        </div>
      )}

      {/* Lista de departamentos */}
      {!loading && filteredDepartments.length > 0 && (
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {filteredDepartments.map(department => (
            <DepartmentCard
              key={department.id}
              department={department}
              onEdit={handleEditDepartment}
              onDelete={handleDeleteDepartment}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DepartmentPage;