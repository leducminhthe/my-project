import React, { useEffect, useRef } from 'react'
import { Card, Row, Col } from 'antd'
import { MomentSvelteGanttDateAdapter, SvelteGantt, SvelteGanttDependencies, SvelteGanttTable } from 'svelte-gantt'
import moment from 'moment';
import { IModelRow, ITaskModel } from '../../types';

const Schedule: React.FC = () => {
  const ganttRef = useRef<HTMLDivElement | null>(null)
  const ganttInstance = useRef<any>(null)
  const initialized = useRef(false)

  const time = (input: string) => {
    return moment(input, 'HH:mm')
  }

  useEffect(() => {
    if (ganttRef.current && !ganttInstance.current && !initialized.current) {   
      initialized.current = true;
    
      let rows: IModelRow[] = [
        {
            id: 10,
            label: "Accounting",
            classes: 'row-group',
        }, {
            id: 20,
            label: "Business Development",
            classes: 'row-group',
        }, {
            id: 3,
            label: "Ida Flewan"
        }, {
            id: 4,
            label: "Lauréna Shrigley"
        }, {
            id: 5,
            label: "Ange Kembry"
        }
      ]
      
      let listData: ITaskModel[] = [
        {
            id: 1,
            resourceId: 10,
            label: "LPCVD",
            from: time("9:00"),
            to: time("11:00"),
            classes: "orange",
            enableResize: false,
        }, {
            id: 2,
            resourceId: 20,
            label: "Entrepreneurship",
            from: time("08:00"),
            to: time("12:30"),
            classes: "orange",
            enableResize: false,
        }, {
            id: 3,
            resourceId: 3,
            label: "PET-CT",
            from: time("13:30"),
            to: time("16:00"),
            classes: "orange",
            enableResize: false,
        }, {
            id: 4,
            resourceId: 4,
            label: "Auditing",
            from: time("9:30"),
            to: time("12:30"),
            classes: "orange",
            enableResize: false,
        }, {
            id: 5,
            resourceId: 20,
            label: "Security Clearance",
            from: time("15:15"),
            to: time("20:00"),
            classes: "green",
            enableResize: false,
        }, {
            id: 6,
            resourceId: 5,
            label: "Policy Analysis",
            from: time("14:00"),
            to: time("18:00"),
            classes: "blue",
            enableResize: false,
        }, {
            id: 7,
            resourceId: 10,
            label: "Xbox 360",
            from: time("13:30"),
            to: time("16:30"),
            classes: "blue",
            enableResize: false,
        }, {
            id: 8,
            resourceId: 3,
            label: "GNU/Linux",
            from: time("08:00"),
            to: time("11:30"),
            classes: "blue",
            enableResize: false,
        }, {
            id: 9,
            resourceId: 4,
            label: "Electronic Trading",
            from: time("14:00"),
            to: time("18:00"),
            classes: "green",
            enableResize: false,
        }, {
            id: 10,
            resourceId: 5,
            label: "Alternative Medicine",
            from: time("06:30"),
            to: time("11:30"),
            classes: "orange",
            enableResize: false,
        }
      ]
      
      const options = {
        dateAdapter: new MomentSvelteGanttDateAdapter(moment),
        rows: rows,
        tasks: listData,
        dependencies: [],
        rowHeight: 52,
        rowPadding: 1,
        fitWidth: true,
        from: moment('00:00', 'HH:mm'),
        to: moment('23:00', 'HH:mm'),
        ganttTableModules: [SvelteGanttTable],
        ganttBodyModules: [SvelteGanttDependencies],
        timeRanges: [],
        headers: [
          { unit: 'day', format: 'DD.MM.YYYY', sticky: true },
          { unit: 'hour', format: 'H', sticky: true },
        ],
        columnUnit: 'minute',
        columnOffset: 15,
        magnetOffset: 15,
      }
      
      try {
        ganttInstance.current = new SvelteGantt({
          target: ganttRef.current,
          props: options,
        });
        
        console.log('Gantt initialized successfully');
      } catch (error) {
        console.error('Error initializing Gantt:', error);
        initialized.current = false;
        ganttInstance.current = null;
      }
    }

    // Cleanup function
    return () => {
      if (ganttInstance.current) {
        try {
          console.log('Destroying Gantt...');
          ganttInstance.current.$destroy();
          ganttInstance.current = null;
          initialized.current = false;
        } catch (error) {
          console.error('Error destroying Gantt:', error);
        }
      }
    }
  }, [])
  
  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={24}>
          <Card title="Schedule of users" style={{ width: '100%' }}>
            <div 
              className="wrapper-gantt"
              ref={ganttRef}
              style={{ 
                width: '100%', 
                border: '1px solid #f0f0f0'
              }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Schedule